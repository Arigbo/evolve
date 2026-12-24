# How the Internet Works (Clients, Servers)
**See it for yourself.** Open your browser's developer tools (F12), choose the **Network** tab and reload a page. Each line is one request to a server. Click the first one to see its status code and headers.

## Following one page load

Type a shop's address and press Enter. Within a second or so:

1. The browser asks DNS for the server's address.
2. It opens a connection and agrees on encryption.
3. It asks for the page and receives HTML.
4. It finds links to style sheets, scripts, fonts and pictures in the HTML, and asks for each one.
5. It draws the page, often before everything has arrived.

So one visit may cause 60 requests or more. Some go to other companies, for fonts, maps or advertising. In the Network tab, the **Domain** column shows them. Each is another place that must be reachable before your page is complete.

## Where is the problem?

"The site doesn't work" can mean many things. Open another site first. If that fails too, it is your connection. Try the same site on mobile data. If it opens there, the fault lies in your Wi-Fi or its DNS. If it fails everywhere, it is probably the server.

## Try it

Open three sites with the Network tab visible. For each, write down the number of requests, the total size at the bottom and how many different domains are involved. Then choose "Slow 4G" and reload. Which site is still pleasant to use? What do you think makes the difference?

? In the client-server model, which side starts the conversation?
+ The client
- The server
- The router
! The client sends a request; the server waits and answers.
? Which is an example of a client?
+ A web browser on your phone
- A database
- A network cable
! It asks a server for pages and data.
? On which port does HTTPS usually listen?
+ 443
- 80
- 22
! Port 80 is used for plain HTTP.

# Understanding URLs and Resources
**See it for yourself.** In the browser console, take an address apart:

```js
const url = new URL("https://shop.com/products?category=books#reviews");
url.hostname;                      // "shop.com"
url.pathname;                      // "/products"
url.searchParams.get("category");  // "books"
url.hash;                          // "#reviews"
```

## Building addresses safely

Joining text by hand breaks as soon as somebody types a space or an `&`:

```js
const search = "rice & beans";
console.log("/search?q=" + search);              // the & cuts the search short

const url = new URL("/search", "https://shop.example");
url.searchParams.set("q", search);
url.searchParams.set("page", "2");
console.log(url.href);   // https://shop.example/search?q=rice+%26+beans&page=2
```

## Relative or absolute?

From the page `https://shop.example/books/african/`:

* `cover.jpg` means `/books/african/cover.jpg`
* `../cover.jpg` means `/books/cover.jpg`
* `/cover.jpg` starts at the top of the site
* `https://other.example/cover.jpg` is complete by itself

A picture that works on one page and is missing on another nearly always has a relative address that starts from the wrong place. Beginning with `/` is the simplest cure.

Good addresses can be read aloud: `/courses/frontend` and not `/p?id=8812&t=3`. Once published, keep them. If you must change one, redirect the old address to the new.

## Try it

Take a long address from a shop you use and split it into its parts with `new URL(...)`. Remove one query parameter at a time and reload. Which are needed, and which only follow you around for advertising? Then write a function that adds a page number to any address without losing the rest.

? In https://example.com/blog?post=123, what is ?post=123?
+ The query
- The path
- The domain
! It passes extra data to the server.
? What does the part after # do?
+ Points to a section within the page
- Chooses the server
- Sets the protocol
! It is called the fragment.
? Which address is clearest for people and search engines?
+ /blog/how-to-code
- /blog?id=123
- /b/x9_17
! It describes what the page contains.

# Domain Name System (DNS)
**See it for yourself.** Ask DNS for an address from your terminal:

```bash
nslookup example.com
```

## What happens on the first visit

Your computer asks a **resolver**, usually run by your internet provider. If the resolver does not know the answer, it asks the servers for `.com`, which point to the servers for `example.com`, which give the address. The answer is then remembered for a while, so the second visit skips all this.

As a frontend developer, you meet DNS in three situations: connecting a domain to your site, a page that uses many other domains (each must be looked up first), and "I changed it and still see the old site".

```bash
nslookup example.com 1.1.1.1     # ask Cloudflare's resolver
nslookup example.com 8.8.8.8     # ask Google's
```

If the answers differ, the change is still spreading. If your page needs a font from another domain, you can let the browser prepare the connection early:

```html
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
```

## Try it

Look up five sites with two different resolvers. Are any addresses the same for different sites? (Large hosts serve many sites from one address.) Then open a news site, count the domains in the Network tab and explain to someone why each new domain makes the page a little slower.

? What does DNS do?
+ Turns domain names into IP addresses
- Encrypts web pages
- Stores passwords
! Computers use the address to find the server.
? Which server holds the final answer for a domain?
+ The authoritative name server
- The web browser
- The router at home
! Root and TLD servers point the way to it.
? Why does DNS use caches?
+ So repeated lookups are quicker
- To keep names secret
- To make domains cheaper
! Your device checks its own cache first.

# HTTP/HTTPS Protocols
**See it for yourself.** In a terminal, run this to see the headers a server sends:

```bash
curl -I https://example.com
```

## Reading an answer

```
HTTP/2 200
content-type: text/html; charset=utf-8
cache-control: public, max-age=300
content-encoding: br
set-cookie: visit=81f2; Secure; HttpOnly; SameSite=Lax
```

It worked (200). This is a page, in UTF-8. The browser may keep it for five minutes. It was compressed with Brotli. And it sets a cookie that scripts cannot read. With a little practice, you can see in ten seconds why a page is slow or why an old version is shown.

## The rows you will see most often

* **304**: "Nothing has changed. Use your copy." Good news.
* **301** or **308**: moved for good. Update your link, and save a trip.
* **404** for a picture or font: a wrong path. Check capital letters.
* **Mixed content**: your page uses HTTPS and asks for something over `http://`. The browser blocks scripts like that.

HTTPS keeps the contents private. It does not say that the owner is honest: a fraudulent shop can have a padlock as well.

## Try it

Run `curl -I` on four sites and compare `cache-control`, `content-encoding` and `server`. Reload a page in the browser twice and look for 304 or "from disk cache". Which files came from your own computer? What would a visitor on an expensive data plan think of a site where nothing does?

? What does HTTPS add to HTTP?
+ Encryption
- Colour
- Faster typing
! TLS encryption protects the data from eavesdropping and tampering.
? What does it mean that HTTP is stateless?
+ Each request is independent of earlier ones
- It works without a server
- It has no methods
! Cookies are one way to carry information between requests.
? Which method is normally used to retrieve a page?
+ GET
- POST
- DELETE
! POST usually sends data to the server.

# Anatomy of a Request-Response Cycle
**See it for yourself.** In the Network tab, open a page address that does not exist on a site you use. Find the 404 status in the list, then compare its headers with a request that succeeded.

## Reading the timing bar

Click a request in the Network tab and open **Timing**:

```
Queueing                2 ms
DNS lookup             24 ms
Initial connection     88 ms    (includes TLS)
Waiting for server    610 ms    <- the server is thinking
Content download       35 ms
```

If "Waiting for server" is long, the backend or its database is slow. A long "Content download" means that the file is too large. "Initial connection" is long when the server is far away. Three different problems, with three different people to talk to.

## Repeating a request

Right-click a request and choose **Copy as fetch** or **Copy as cURL**. You can now repeat it exactly, change one thing and compare. When you report an error to a backend colleague, send the method, the address, what you sent, the status and the reply. That saves an hour of questions. Remove cookies and tokens first, since anyone who has them can act as you.

## Try it

Load a page and sort the requests by time. For the slowest three, write down which part of the timing is the longest and what you would do about it. Then copy one as fetch, run it in the console with a wrong value and look at the reply. Did the server explain what was wrong?

? What does the status code 404 mean?
+ The resource was not found
- Everything worked
- The server crashed
! 200 means OK and 500 is a server error.
? Which part of a request says what kind of action is wanted?
+ The method
- The status code
- The footer
! GET and POST are methods.
? What does Content-Type: application/json tell the client?
+ The body contains JSON
- The page is missing
- The user is signed in
! Headers describe the message.

# Web Browsers and Rendering Engines
**See it for yourself.** In the developer tools, open the **Elements** tab. You are looking at the DOM the browser built. Change some text there and watch the page update.

## From text to pixels

The browser reads HTML into the **DOM** and CSS into its own tree. It joins the two, calculates the position of every box (**layout**), fills in the pixels (**paint**) and puts the layers together (**composite**).

A change can restart it at different points:

* a new `width` or `top`: layout, paint, composite. Expensive.
* a new `color`: paint, composite.
* a new `transform` or `opacity`: often only composite. Cheap.

This is why animations should use `transform`.

CSS in the `head` holds back drawing until it has arrived, and an ordinary `<script>` stops the reading of the HTML. Write `<script src="app.js" defer></script>`, and the page is read first.

## One page, several engines

Chrome and Edge use Blink, Safari uses WebKit and Firefox uses Gecko. On iPhones, nearly all browsers use WebKit, whatever the icon says. So test in at least one of each, and look up new features on caniuse.com or in MDN's Baseline label.

## Try it

Open the Rendering panel in Chrome's tools and switch on "Paint flashing". Scroll, move over buttons and open a menu. What flashes that has not changed? Then open a page of yours in a second engine and write down every difference you can see.

? What does the browser build from HTML?
+ The DOM
- The CSSOM
- The V8 engine
! CSS becomes the CSSOM, and both form the render tree.
? Which engine does Chrome use to render pages?
+ Blink
- Gecko
- WebKit
! Firefox uses Gecko and Safari uses WebKit.
? Why test a site in several browsers?
+ They can display the same page differently
- Each needs its own domain
- It makes the site faster
! Rendering engines do not behave identically in every case.

# Introduction to Frontend vs. Backend
**Think it through.** Pick an app you use. Write down three things the frontend does, three things the backend must do, and one piece of data that travels between them.

## One button, both sides

Someone presses "Buy":

* **Frontend**: disables the button, shows "Sending...", sends the product and quantity.
* **Backend**: checks who it is, looks up the price in its own database, checks the stock, takes the payment and saves the order.
* **Frontend**: shows the order number, or an explanation and a way forward.

Why does the backend look up the price again, when the page already shows it? Because anyone can change what the browser sends. Everything in the browser belongs to the visitor. It is there for convenience, and never for safety.

## Agreeing before you build

The two sides meet in the **API**. Agree on an example first:

```json
{ "productId": 42, "quantity": 2 }
```

and on the answers, including the unpleasant ones: sold out, not signed in, invalid. Then both people can work at the same time, one with invented data and the other without a page.

## Try it

Choose a feature, such as "forgotten password". Write each step in two columns, browser and server. Mark every point at which the server must check something again that the page has already checked. Then write the example request and three possible answers. Show it to a friend: could they build one half without asking you?

? Which is a backend job?
+ Checking a password against a database
- Choosing the button colour
- Animating a menu
! The backend handles data, logic and security.
? How do frontend and backend usually talk?
+ Through an API over HTTP
- By sharing a keyboard
- Through CSS
! The frontend sends requests and receives data such as JSON.
? Which set of technologies belongs to the frontend?
+ HTML, CSS and JavaScript
- PostgreSQL and MongoDB
- Nginx and Linux
! These run in the browser.

# Cookies and Session Storage
**See it for yourself.** In the console, save a value, reload the page and read it. Then open the page in a new tab and try again.

```js
sessionStorage.setItem("filter", "price-low");
sessionStorage.getItem("filter");
```

## Choosing the right place

```
                 Sent to server?   Lives until             Size
Cookie           with each request  its date, or closing    about 4 KB
sessionStorage   no                 the tab is closed       about 5 MB
localStorage     no                 somebody clears it      about 5 MB
```

* Signed in or not: a cookie from the server, with `HttpOnly`, so that scripts cannot read it.
* Dark mode: `localStorage`.
* A half-filled form in this tab: `sessionStorage`.
* Passwords and tokens: neither kind of storage. Any script on the page can read them, including one that an attacker has slipped in.

## Reading without crashing

Storage holds only text, may contain old or damaged data, and can be switched off. So:

```js
function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* full or blocked */ }
}
```

## Try it

Use these two functions to remember a theme choice. Then write nonsense into the value in the Application tab and reload: does the page survive? Look at the cookies of a site you use. Which have `HttpOnly`, which come from other companies, and which would you miss if they were gone?

? What happens to session storage when the tab closes?
+ It is cleared
- It is sent to the server
- It is kept for a year
! Local storage is the version that stays.
? What is sent to the server with each request?
+ Cookies
- Session storage
- Local storage
! That is why too many cookies slow requests down.
? Which header does a server use to create a cookie?
+ Set-Cookie
- Content-Type
- Accept
! The browser stores the cookie and sends it back.

# Introduction to HTML and the Web
**See it for yourself.** Save this as `index.html` and open it in a browser:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>My first page</title>
  </head>
  <body>
    <h1>Hello, Lagos</h1>
    <p>I am learning HTML.</p>
  </body>
</html>
```

## What each line does

In the page from this lesson, `<!DOCTYPE html>` tells the browser to use modern rules. `lang="en"` tells a screen reader how to pronounce the words. `charset` makes `₦` and `é` appear correctly. Without the `viewport` line, a phone shows the page as if it were a wide screen, with tiny text. `<title>` is the text on the tab and in search results.

HTML forgives mistakes, and that can fool you. If you forget a closing tag, the browser guesses, and the page may look right while its structure is wrong. Look in the Elements tab to see what it really built.

## Adding the next things

```html
<p>
  Read about our <a href="/courses">courses</a> or
  <a href="mailto:hello@example.com">write to us</a>.
</p>
<img src="class.jpg" alt="Students around a laptop" width="600" height="400" />
```

Link text should make sense by itself. Someone who jumps from link to link with a screen reader hears "courses" and "write to us", which is useful. "Click here" three times is not.

## Try it

Make a page about a person or place you know, with a heading, two paragraphs, a list, a picture and two links. Remove the `viewport` line and look at it on a phone. Then delete a closing tag and compare your file with the Elements tab. What did the browser decide?

? What does HTML describe?
+ The structure and content of a page
- The colours of a page
- The speed of a server
! CSS handles the appearance.
? Which element holds the content people see?
+ body
- head
- title
! The head holds information about the page.
? What is the extra information inside a tag, such as alt="Logo", called?
+ An attribute
- A selector
- A variable
! Attributes adjust or describe an element.

# Structuring Content with Headings, Paragraphs, and Lists
**See it for yourself.** Take a recipe and mark it up: one `h1` for the dish, `h2` for Ingredients and Method, a `ul` for the ingredients and an `ol` for the steps.

## Headings are a table of contents

Read only the headings of your page. Do they tell the story?

```html
<h1>Jollof rice for six people</h1>
<h2>Ingredients</h2>
<h2>Method</h2>
<h3>The pepper base</h3>
<h3>Cooking the rice</h3>
<h2>If it burns at the bottom</h2>
```

Choose the level by **meaning** and never by size, because CSS decides the size. Do not jump from `h2` to `h4`. People with screen readers move from heading to heading as you move your eyes.

## Lists with a purpose

Use `ol` when the order matters, `ul` when it does not and `dl` for pairs of a term and its explanation:

```html
<dl>
  <dt>Opening hours</dt><dd>Monday to Saturday, 9 to 6</dd>
  <dt>Phone</dt><dd><a href="tel:+2348030000000">0803 000 0000</a></dd>
</dl>
```

For space between paragraphs, use CSS and not empty `<p>` or several `<br>`. `<br>` is for lines that belong together, such as an address or a poem.

## Try it

Take a long article from the web and write its headings as an indented list. Is any level missing or misused? Then mark up a page of your own notes, turn off all CSS and read it. Is it still clear? If so, the structure is good.

? Which list suits steps that must be followed in order?
+ ol
- ul
- p
! It numbers the items.
? What should follow an h2 for a sub-section inside it?
+ h3
- h5
- h1
! Skipping levels confuses people who move by headings.
? Should you choose a heading level for its size?
+ No, choose it for its place in the structure
- Yes, always
- Yes, on phones only
! Use CSS to change the size.

# Semantic HTML5 Tags
**See it for yourself.** Build this outline, then rewrite one of your older pages the same way:

```html
<header>Logo and <nav>menu</nav></header>
<main>
  <article>
    <h1>Post title</h1>
    <p>Text</p>
  </article>
  <aside>Related posts</aside>
</main>
<footer>Contact</footer>
```

## Choosing a tag with questions

* Would it make sense alone, for example in a newsletter? `article`.
* Is it a part of a page with its own heading? `section`.
* Are these the main ways to move around? `nav`.
* Is it related, but not necessary? `aside`.
* Does it exist only for styling? `div`. There is no shame in it.

There is one visible `main` on each page. `header` and `footer` can also be used **inside** an article, for the author and date.

## Elements that save you JavaScript

```html
<details>
  <summary>Can I pay in instalments?</summary>
  <p>Yes, in three parts, without extra cost.</p>
</details>

<time datetime="2026-05-14T18:00">Thursday at 6 p.m.</time>

<dialog id="confirm">
  <form method="dialog">
    <p>Remove this course?</p>
    <button value="no">Keep it</button>
    <button value="yes">Remove it</button>
  </form>
</dialog>
```

`details` opens and closes by itself, also with the keyboard. A `dialog` opened with `showModal()` keeps the focus inside and closes with Escape. Recreating that by hand takes a hundred lines, and usually misses something.

## Try it

Find a page made of many `div`s and rewrite the outline with meaningful tags. Compare both in the Accessibility panel of the developer tools. Then add a question-and-answer section with `details` and use it with only the keyboard. What did you get without writing any script?

? Which element should wrap a menu of links?
+ nav
- div
- aside
! It tells screen readers that this is navigation.
? How many visible main elements should a page have?
+ One
- Three
- One per section
! It marks the primary content of the page.
? Why choose article over div for a blog post?
+ It says what the content is
- It loads faster
- It adds a border
! Meaning helps search engines and assistive technology.

# Image and Multimedia Elements
**See it for yourself.** Add a picture that suits the screen size and does not move the layout as it loads:

```html
<img
  src="market-800.webp"
  srcset="market-400.webp 400w, market-800.webp 800w"
  sizes="(max-width: 600px) 100vw, 600px"
  width="800" height="533" loading="lazy"
  alt="Two women arranging tomatoes at a market stall"
/>
```

## Writing the alternative text

Ask what the picture does on **this** page:

* A photo in a report about a market: "Two women arranging tomatoes at a stall in Mile 12".
* The same photo as decoration behind a heading: `alt=""`, so that screen readers skip it.
* A logo that links to the home page: "Evolve, home".
* A chart: the message. "Sales doubled between January and June". Put the numbers in a table nearby.

Leaving out `alt` altogether is the worst choice, because some screen readers will then read the file name.

## Video that respects people

```html
<video controls preload="none" poster="tour.webp" width="1280" height="720">
  <source src="tour.webm" type="video/webm" />
  <source src="tour.mp4" type="video/mp4" />
  <track kind="captions" src="tour.en.vtt" srclang="en" label="English" default />
</video>
```

`preload="none"` means that nobody pays for data until they press play. Captions help people who are deaf and also everyone on a bus without headphones. An embedded YouTube video can load a megabyte before anybody plays it, so show a picture with a link first.

## Try it

Take five pictures from a page and write the text for each, thinking of its purpose there. Read them to somebody who cannot see the page: what do they imagine? Then add a short video with captions, turn off the sound and see whether it still makes sense.

? What is alt text for?
+ Describing the image to people who cannot see it
- Setting the image size
- Naming the photographer
! It is also shown when the image fails to load.
? Which element offers different images for different screens?
+ picture
- audio
- figure
! It holds several sources and the browser chooses one.
? What does the controls attribute add to a video?
+ Play, pause and volume buttons
- Subtitles
- A thumbnail
! The poster attribute sets the thumbnail.

# Working with Tables
**See it for yourself.** Build a small price list:

```html
<table>
  <caption>Prices this week</caption>
  <thead>
    <tr><th scope="col">Item</th><th scope="col">Price</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Rice, 5 kg</th><td>₦9,500</td></tr>
    <tr><th scope="row">Beans, 1 kg</th><td>₦2,200</td></tr>
  </tbody>
</table>
```

## Making a wide table usable on a phone

Do not shrink the text. Let the table scroll inside its own box, so that the page itself stays still:

```html
<div class="table-box" role="region" aria-labelledby="fees" tabindex="0">
  <table>
    <caption id="fees">Course fees, 2026</caption>
    <thead>
      <tr><th scope="col">Course</th><th scope="col">Weeks</th><th scope="col">Fee (₦)</th></tr>
    </thead>
    <tbody>
      <tr><th scope="row">Frontend</th><td>12</td><td class="num">150,000</td></tr>
      <tr><th scope="row">Data Science</th><td>16</td><td class="num">210,000</td></tr>
    </tbody>
  </table>
</div>
```

```css
.table-box { overflow-x: auto; }
table { border-collapse: collapse; width: 100%; }
th, td { padding: 0.6rem 0.8rem; text-align: left; border-bottom: 1px solid #ddd; }
.num { text-align: right; font-variant-numeric: tabular-nums; }
```

`tabindex="0"` lets keyboard users scroll it. Numbers are aligned to the right with digits of equal width, so that they can be compared at a glance.

Use a table for data, never for page layout. If the table has only one column of facts, a list is better.

## Try it

Build a table with your weekly timetable or some prices. Look at it at 320 pixels wide. Then listen to it with a screen reader and move from cell to cell: does it name the row and the column? Remove `scope` and `caption` and compare. (The fees above are invented.)

? Which element creates a table row?
+ tr
- td
- th
! td is a data cell and th is a header cell.
? What does scope="col" tell a screen reader?
+ This header belongs to the column below it
- The column is hidden
- The column is wide
! It links data cells to their headers.
? When should you not use a table?
+ For the layout of a page
- For a price list
- For exam results
! Use Grid or Flexbox for layout.

# HTML Forms and Inputs
**See it for yourself.** Submit this form with the email missing, then with one that is wrong. The browser checks both for you.

```html
<form action="/subscribe" method="post">
  <label for="email">Email</label>
  <input id="email" name="email" type="email" autocomplete="email" required />
  <button>Subscribe</button>
</form>
```

## Choosing the right field

```html
<label for="phone">Phone number</label>
<input id="phone" name="phone" type="tel" autocomplete="tel"
       aria-describedby="phone-help" required />
<p id="phone-help">We call only if there is a problem with your order.</p>

<fieldset>
  <legend>How would you like to receive it?</legend>
  <label><input type="radio" name="delivery" value="home" checked /> Home delivery</label>
  <label><input type="radio" name="delivery" value="pickup" /> I will collect it</label>
</fieldset>
```

`type="tel"` shows the number keyboard on a phone. `autocomplete` lets the browser fill the field in. `fieldset` and `legend` say what the choices are about. Without a `name`, a field is **not sent**, which is a mistake everyone makes once.

For amounts and codes, use `type="text" inputmode="numeric"`. `type="number"` is for real quantities; it removes leading zeros and can change when someone scrolls.

A placeholder is not a label. It disappears as soon as you type, when you need it most.

## Try it

Build an order form with a name, a phone number, a choice and a message. Fill it in on a phone with one hand. Does each field bring up the right keyboard? Can you tick a radio button by tapping its **text**? Then remove one field that you do not truly need, and explain why nobody will miss it.

? What connects a label to its input?
+ The label's for matches the input's id
- They have the same colour
- They are on the same line
! Tapping the label then also selects the field.
? Which attribute gives a field its name when the form is sent?
+ name
- id
- class
! A field with no name is not sent at all.
? Which element is best for a long message?
+ textarea
- input type="text"
- select
! It allows several lines.

# Accessibility (ARIA roles and attributes)
**See it for yourself.** Turn on your screen reader (Narrator on Windows, VoiceOver on Mac, TalkBack on Android). Move to an icon button that has no label, then add `aria-label="Close menu"` and listen again.

## First rule: use the real element

```html
<!-- needs a role, a tabindex and two key handlers, and still feels wrong -->
<div class="btn" onclick="save()">Save</div>

<!-- needs nothing -->
<button type="button" onclick="save()">Save</button>
```

ARIA changes only what is **announced**. `role="button"` on a `div` promises a button and gives it no keyboard behaviour. A wrong role is worse than none.

## Where ARIA is right

```html
<button aria-expanded="false" aria-controls="menu">Menu</button>
<ul id="menu" hidden>...</ul>

<button aria-label="Remove Rice, 5 kg from the basket">✕</button>

<p role="status" id="message"></p>
```

Your script changes `aria-expanded` to `"true"` when the menu opens. Whatever you write into the `status` element is read aloud without moving the focus, for example "Added to basket".

A quick test with the keyboard: press Tab through the whole page. Can you always see where you are? Is the order sensible? Can you open and close everything? Never remove the outline without replacing it: use `:focus-visible`.

## Try it

Put your mouse away and order something in an online shop, up to the payment page. Write down each place where you got stuck. Then do the same on a page of your own and repair the worst problem. Did you need ARIA for it, or only a better element?

? What does aria-label do?
+ Gives an element a name for screen readers
- Changes its colour
- Makes it clickable
! It is useful for buttons that show only an icon.
? What should you try before ARIA?
+ The right native HTML element
- A new framework
- A larger font
! A real button already has the role, focus and keyboard behaviour.
? What does aria-live="polite" do?
+ Announces changes when the user is idle
- Plays a sound
- Hides the element
! It is helpful for messages that appear later.

# Best Practices for Clean and Maintainable HTML
**See it for yourself.** Paste one of your pages into the W3C validator at validator.w3.org. Fix each message, starting at the top, since one mistake often causes several.

## Before and after

```html
<div class="title big blue" onclick="location='/courses'"><b>See our courses</b></div>
<br><br>
<img src="IMG_2231.JPG">
```

```html
<h2 class="promo-title"><a href="/courses">See our courses</a></h2>
<img src="/images/evening-class.webp" width="800" height="533"
     alt="An evening class working in pairs" />
```

The second can be used with a keyboard, opened in a new tab, found by search engines and understood by the next developer. Its class says what it **is** (`promo-title`) and not how it looks today (`big blue`), so a new design does not turn it into a lie.

## Habits that pay off

* Let Prettier format everything. Nobody should discuss spaces.
* Ids are unique on a page. Two `id="email"` connect a label to the wrong field.
* Keep styles out of the HTML and scripts in their own files.
* A comment explains **why**: `<!-- the bank requires this exact wording -->`.
* Copying the same block a fourth time means that you need a template or a component.

## Try it

Choose an old page of yours. Validate it, format it and replace every class that describes an appearance with one that describes a purpose. Then ask someone to change the phone number and the opening hours in it. How long did they need, and in how many places did they have to look?

? Why avoid inline styles?
+ Styling belongs in CSS, where it can be reused
- They do not work
- They are slower to type
! Keeping structure and style apart makes changes easier.
? What does the W3C validator do?
+ Finds errors in your HTML
- Publishes your site
- Writes alt text
! It reports problems such as unclosed tags.
? Which is a deprecated tag to avoid?
+ font
- section
- main
! Use CSS for fonts.

# CSS Syntax and Selectors
**See it for yourself.** Predict the colour of the paragraph before you run this:

```html
<style>
  p { color: blue; }
  .note { color: green; }
  #intro { color: red; }
</style>
<p id="intro" class="note">What colour am I?</p>
```

It is red, because an ID is more specific than a class, and a class more than an element.

## Why is my rule ignored?

Look at the element in the Styles panel. Crossed-out rules have lost. Reasons, in the order in which the browser decides:

1. `!important`, which should be your last resort.
2. **Layers**, if you use `@layer`: later layers win.
3. **Specificity**: id, then class, then element.
4. **Order**: with equal weight, the last one wins.

Most trouble disappears if you style with single classes and keep everything equally light. `.nav .list .item a` is hard to override. `.nav-link` is not.

## Selectors worth knowing

```css
.card > h3 { margin-top: 0; }                  /* only direct children */
li:not(:last-child) { border-bottom: 1px solid; }
input:user-invalid { border-color: crimson; }  /* only after the person has typed */
.field:has(input:focus) { background: #f4f3ff; }  /* a parent, by what is in it */
:where(ul, ol) { padding-left: 1.2rem; }       /* weighs nothing, easy to override */
```

`:has()` lets you style a box because of its contents. For years, that needed JavaScript.

## Try it

Write three rules that disagree about the colour of one paragraph, and predict the winner before you look. Change only the order, then only the specificity. Next, find a rule in a project with four or more parts in its selector and replace it with a single class. What else changed that you had not expected?

? Which selector targets class="button"?
+ .button
- #button
- button
! A dot means class and a hash means ID.
? Which selector wins when they conflict?
+ #header
- .header
- header
! IDs have the highest specificity of the three.
? What does nav > a select?
+ Links that are direct children of nav
- Every link on the page
- The nav inside a link
! The > sign means direct child.

# The Box Model, Sizing, and Spacing
**See it for yourself.** Most projects start with this rule. Remove it and see how the widths change:

```css
*, *::before, *::after { box-sizing: border-box; }
.card { width: 300px; padding: 15px; border: 1px solid; margin: 10px; }
```

## Doing the sum

With the browser's default, `width: 300px; padding: 15px; border: 1px` takes 332 pixels: 300 + 2 x 15 + 2 x 1. With `border-box` it takes exactly 300, and the content gets what is left, 268. Now two cards of 50 percent really fit side by side.

Margins have a surprise of their own. Vertical margins of neighbours **collapse**: 30 below one and 20 above the next give 30 and not 50. Inside flex and grid containers they do not. Many people avoid the subject by giving the parent a `gap`.

## Sizes that adapt

```css
.page { width: min(100% - 2rem, 70rem); margin-inline: auto; }
.hero { min-height: 60svh; }
.avatar { width: 3rem; aspect-ratio: 1; object-fit: cover; }
```

The first line gives a column that is never wider than 70rem and always leaves a little space at the edges. `svh` counts the screen of a phone with its address bar visible, which avoids jumping.

Do not set a `height` on boxes with text. Someone will enlarge the text, and it will run out of the box. Use `min-height`.

## Try it

Inspect a card in the developer tools and check the numbers in the box diagram by hand. Then build a page with the `.page` rule, enlarge the text to 200 percent and look for anything that overflows. Which fixed size was to blame?

? What is the order of the box model from the inside out?
+ Content, padding, border, margin
- Margin, border, padding, content
- Content, border, padding, margin
! Padding is inside the border and margin is outside.
? With border-box, how wide is a box with width: 300px and padding: 15px?
+ 300px in total
- 330px in total
- 270px in total
! The padding is included in the width.
? Which property adds space inside the border?
+ padding
- margin
- gap
! Margin adds space outside it.

# Working with Colors and Backgrounds
**See it for yourself.** Put text over a photo and keep it readable with a dark layer:

```css
.hero {
  color: white;
  background:
    linear-gradient(rgb(0 0 0 / 0.55), rgb(0 0 0 / 0.55)),
    url("market.webp") center / cover;
}
```

## A small system instead of 40 shades

```css
:root {
  color-scheme: light dark;
  --page: light-dark(#ffffff, #14141a);
  --text: light-dark(#1b1b1f, #f1f1f4);
  --quiet: light-dark(#595963, #a8a8b3);
  --brand: light-dark(#3b2fd6, #a49dff);
}
body { background: var(--page); color: var(--text); }
a { color: var(--brand); }
.hint { color: var(--quiet); }
.tag { background: color-mix(in oklab, var(--brand) 12%, var(--page)); }
```

Each colour is written down once, for both modes. `color-mix` makes a pale version that always suits the brand. If the brand changes, you edit one line.

## Can it be read?

Ordinary text needs a contrast of at least 4.5 to 1 with its background, and large text 3 to 1. The colour picker in the developer tools shows the number. Light grey on white looks elegant on a designer's screen and vanishes in the midday sun.

Never let colour carry a message alone. About 1 in 12 men sees red and green differently. Add a word or a sign: "✕ Payment failed".

## Try it

Take a page and list all the colours in it. How many differ only slightly by accident? Reduce them to about six with names that describe their role. Check every pair for contrast, in both modes. Then print the page in black and white: is anything lost?

? What contrast ratio does WCAG ask for normal text?
+ 4.5:1
- 1:1
- 2:1
! Low contrast is hard to read, above all in sunlight.
? What does the last value do in rgba(0, 0, 255, 0.5)?
+ Sets the transparency
- Sets the brightness of blue
- Rounds the corners
! 0 is see-through and 1 is solid.
? What does background-size: cover do?
+ Fills the area, cropping if needed
- Repeats the image
- Hides the image
! The image keeps its proportions.

# Typography and Fonts
**See it for yourself.** Apply this to a long article and compare it with the browser's default:

```css
body { font-family: system-ui, sans-serif; font-size: 1rem; line-height: 1.6; }
article { max-width: 65ch; }
h1 { font-size: clamp(1.75rem, 5vw, 3rem); line-height: 1.15; }
```

`65ch` limits lines to about 65 characters, which is comfortable to read.

## Loading a font without a flash or a wait

```css
@font-face {
  font-family: "Inter";
  src: url("/fonts/inter-latin.woff2") format("woff2");
  font-weight: 100 900;        /* one variable file for every weight */
  font-display: swap;
}
:root { font-family: "Inter", system-ui, sans-serif; }
```

`swap` shows text at once in the system font and exchanges it later. A **variable** font holds all weights in a single file. Check that yours contains the letters you need: ₦, and ẹ, ọ and ṣ for Yoruba. If one is missing, the browser takes it from another font, and it looks like a stain.

Often `system-ui` is enough. It costs nothing to load.

## Rhythm

```css
h1, h2, h3 { line-height: 1.15; text-wrap: balance; }
p { line-height: 1.6; text-wrap: pretty; }
p + p { margin-top: 1em; }
```

Large text needs less space between lines than small text. Put more space **above** a heading than below it, so that it clearly belongs to what follows. Use `rem`, not `px`, for text, so that it follows the size people have chosen in their browser.

## Try it

Take a page with a lot of text and change only four things: the size, the line height, the width of the column and the space around headings. Show both versions to two people and ask which they would rather read. Then block the font in the Network tab and reload. Is the page still pleasant?

? Why list more than one font in font-family?
+ The browser uses the next if the first is missing
- To mix them in one word
- To make the text bold
! The last is usually generic, such as sans-serif.
? What is rem relative to?
+ The font size of the root element
- The screen width
- The parent's width
! It respects the size people choose in their browser.
? What can too many custom fonts cause?
+ Slower page loads
- Missing images
- Broken links
! Every font file must be downloaded.

# Flexbox for One-Dimensional Layouts
**See it for yourself.** Build a header with the logo on the left and links on the right:

```css
header { display: flex; justify-content: space-between; align-items: center; gap: 1rem; }
nav { display: flex; flex-wrap: wrap; gap: 1rem; }
```

Change `flex-direction` to `column` and notice how the two alignment properties swap directions.

## Understanding grow, shrink and basis

```css
.search { display: flex; gap: 0.5rem; }
.search input { flex: 1; min-width: 0; }   /* takes what is left */
.search button { flex: none; }             /* keeps its natural size */
```

`flex: 1` means "take a share of the free space". Two items with `flex: 1` are equal, while `flex: 2` beside `flex: 1` receives twice the share.

`min-width: 0` looks odd and solves the most common flex puzzle: an item refuses to become smaller than its content, and a long word pushes everything out of the screen.

## Small patterns you will use weekly

```css
.center { display: grid; place-items: center; min-height: 100svh; }
.tags { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.nav-login { margin-left: auto; }          /* pushes itself to the right */
.card { display: flex; flex-direction: column; }
.card .button { margin-top: auto; }        /* always at the bottom */
```

With the last two, buttons line up across a row of cards, even if one text is longer than the others.

If you change the order with `order` or `row-reverse`, keyboard and screen reader users still move in the order of the HTML. Use it only where the sequence does not matter.

## Try it

Build a card row with texts of different lengths and buttons that line up. Then build a chat message with a picture, a text and a time, and use a word of 60 letters. What breaks? Repair it with one line.

? What kind of layout is Flexbox made for?
+ One direction, a row or a column
- Rows and columns together
- Only text
! Use Grid when you need both directions.
? Which property places items along the main direction?
+ justify-content
- align-items
- font-weight
! align-items works across it.
? What does flex-wrap: wrap do?
+ Lets items move to a new line when space runs out
- Hides extra items
- Reverses the order
! It helps on narrow screens.

# CSS Grid for Two-Dimensional Layouts
**See it for yourself.** This grid of cards adapts to any screen without a media query. Resize the window and watch:

```css
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(16rem, 100%), 1fr));
  gap: 1rem;
}
```

## Drawing a page with names

```css
.page {
  display: grid;
  gap: 1rem;
  grid-template-areas:
    "head"
    "main"
    "side"
    "foot";
}
@media (min-width: 60rem) {
  .page {
    grid-template-columns: 1fr 18rem;
    grid-template-areas:
      "head head"
      "main side"
      "foot foot";
  }
}
header { grid-area: head; }
main   { grid-area: main; min-width: 0; }
aside  { grid-area: side; }
footer { grid-area: foot; }
```

You can see the layout in the code. To move the side column, you move a word.

## Grid or flexbox?

If things follow one another and may wrap as they like, such as tags or a toolbar, use flexbox. If rows **and** columns should line up, use grid. They work well together: a grid for the page and flexbox inside each card.

`subgrid` lets the parts of neighbouring cards share the same rows, so that titles, texts and prices line up across a whole row:

```css
.cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
.card { display: grid; grid-template-rows: subgrid; grid-row: span 3; }
```

## Try it

Draw the front page of a newspaper on paper and rebuild it with named areas. Make it a single column on a phone. Open the Layout panel and switch on the grid lines to check. Then try the same with flexbox only. Where did it become awkward?

? What does grid-template-columns: 1fr 2fr create?
+ Two columns, the second twice as wide
- Two rows
- Three equal columns
! fr is a share of the free space.
? Which property sets the space between grid items?
+ gap
- margin-auto
- border
! It works in Flexbox as well.
? When is Grid a better choice than Flexbox?
+ When rows and columns must line up
- When there is one row of buttons
- When styling text
! Grid controls both directions at once.

# Responsive Design with Media Queries
**See it for yourself.** Start with the phone and add to it:

```css
.layout { display: grid; gap: 1rem; }

@media (min-width: 48rem) {
  .layout { grid-template-columns: 1fr 18rem; }
}
```

Open the device toolbar in the developer tools and check at 360 pixels wide first.

## Letting the content decide

Do not collect the widths of popular phones. Make the window slowly narrower and add a breakpoint where **your** design starts to look wrong. Two or three are usually enough, and many layouts need none:

```css
.grid { grid-template-columns: repeat(auto-fit, minmax(min(16rem, 100%), 1fr)); }
h1 { font-size: clamp(1.75rem, 1.2rem + 2.5vw, 3rem); }
```

## When the box matters more than the screen

A card may sit in a wide column on one page and a narrow one on another. A **container query** asks about the space it really has:

```css
.slot { container-type: inline-size; }
.card { display: grid; gap: 1rem; }
@container (min-width: 28rem) {
  .card { grid-template-columns: 10rem 1fr; }
}
```

Now the same card works everywhere without extra classes.

Media queries know more than width: `(hover: hover)` for devices with a real pointer, `(prefers-color-scheme: dark)`, `(prefers-reduced-motion: reduce)` and `print`. Never hide something on hover alone, because touch screens cannot hover.

## Try it

Take a page and look at it at 320, 360, 768 and 1,440 pixels, and with text at 200 percent. Note every fault. Repair as many as you can **without** a media query. How many did you still need? Then turn a card into a container-aware one and put it in a narrow and a wide column.

? What does mobile-first mean?
+ Base styles are for small screens, with additions for larger ones
- The site works only on phones
- Phones get a separate website
! Use min-width queries to add to it.
? When does @media (max-width: 600px) apply?
+ When the screen is 600px wide or less
- When it is wider than 600px
- Only at exactly 600px
! max-width sets the upper limit.
? Where should you add a breakpoint?
+ Where the layout starts to look wrong
- At every 10 pixels
- At each new phone model
! Let the content decide.

# CSS Animations and Transitions
**See it for yourself.** Notice that the movement is added only for people who have not asked for less of it:

```css
.card:hover { transform: translateY(-4px); }

@media (prefers-reduced-motion: no-preference) {
  .card { transition: transform 200ms ease-out; }
}
```

## Movement with a reason

Good movement answers a question: where did this come from, did my tap work, what has changed? Everything else gets in the way by the third visit.

```css
.toast { translate: 0 120%; opacity: 0; }
.toast.open { translate: 0; opacity: 1; }

@media (prefers-reduced-motion: no-preference) {
  .toast { transition: translate 200ms ease-out, opacity 200ms ease-out; }
}
```

Keep it short, around 150 to 300 milliseconds. Arriving things slow down at the end (`ease-out`), and leaving ones may go faster. If somebody has asked for less movement, the message still appears, only without travelling.

## A repeated animation

```css
@keyframes pulse { 50% { opacity: 0.5; } }
.skeleton { background: #e6e6ec; border-radius: 0.5rem; }
@media (prefers-reduced-motion: no-preference) {
  .skeleton { animation: pulse 1.5s ease-in-out infinite; }
}
```

Animate `transform`, `translate`, `scale` and `opacity`. Animating `width`, `height` or `top` forces the browser to calculate the layout again in each frame, and a cheap phone will stutter.

Anything that moves by itself for more than five seconds beside other content needs a way to stop it.

## Try it

Give a button a pressed state and a message a soft arrival. Slow them down to 10 percent in the Animations panel and watch: does anything jump? Then turn on "reduce motion" in your system settings. Is every piece of information still there?

? What is the difference between a transition and an animation?
+ A transition goes between two states; an animation can have many steps
- They are the same
- A transition needs JavaScript
! Animations use @keyframes.
? What is prefers-reduced-motion for?
+ Respecting people who want less movement
- Saving the battery only
- Making pages load faster
! Movement can make some people feel ill.
? Which property is cheapest for the browser to animate?
+ transform
- width
- margin
! It does not force the layout to be recalculated.

# Introduction to Preprocessors (Sass/Less)
**See it for yourself.** Install Sass with `npm install -D sass` (the older `node-sass` is no longer maintained) and compile this:

```scss
$primary: #3b2fd6;

@mixin button($color) {
  padding: 0.75rem 1.25rem;
  background: $color;
  &:hover { filter: brightness(0.9); }
}

.buy { @include button($primary); }
```

Run `npx sass styles.scss styles.css` and compare the two files.

## What CSS can now do by itself

Sass was once needed for variables and nesting. Browsers can do both:

```css
.card {
  --gap: 1rem;
  padding: var(--gap);
  &:hover { box-shadow: 0 4px 12px rgb(0 0 0 / 0.15); }
  & h3 { margin: 0; }
}
```

There is a real difference: a Sass variable is replaced when you **compile**, while a CSS variable lives in the browser. So only the second can change for dark mode or be set by JavaScript.

Sass is still good at splitting files, at mixins and at loops:

```scss
@use "sass:map";
$space: ("s": 0.5rem, "m": 1rem, "l": 2rem);

@each $name, $size in $space {
  .stack-#{$name} > * + * { margin-top: $size; }
}
.box { padding: map.get($space, "m"); }
```

This writes three classes from one list. Use `@use` to include files. The older `@import` is on its way out.

Do not nest more than two levels. `.page .content .list .item a` was easy to write and will be painful to override. (This website is styled with Sass, and with CSS variables for its colours.)

## Try it

Compile the loop above and read the result. Add a fourth size. Then take a Sass file and mark everything that plain CSS could do today. Is what is left enough reason to keep Sass in a new project? Defend your answer in three sentences.

? What can the browser read directly?
+ CSS
- Sass
- Less
! Preprocessor files must be compiled first.
? How do you write a variable in Sass?
+ $primary
- @primary
- %primary
! Less uses the @ sign.
? What is a mixin?
+ A reusable block of styles
- A type of colour
- A compiled file
! You add it with @include.

# Working with Remote Repositories
A **remote** is a copy of the project on another computer, usually GitHub. By custom it is called `origin`.

```bash
git clone https://github.com/you/site.git    # copy it to your computer
git remote -v                                # show the addresses
git push -u origin contact-form              # send a new branch
git fetch                                    # get news, change nothing
git pull                                     # fetch and merge
```

The `-u` links your branch with the one on GitHub, so `git push` is enough afterwards.

**Fetch or pull?** `fetch` only downloads, so you can look before you join: `git log main..origin/main --oneline`. `pull` also merges.

If a push is **rejected**, someone pushed before you. Do not use force. Pull, solve any conflict, then push again.

To connect a project that began on your computer:

```bash
git remote add origin https://github.com/you/site.git
git push -u origin main
```

If you want to help on a project you cannot write to, make a **fork**, your own copy on GitHub. Add the original as `upstream`, so you can get its updates.

To sign in, GitHub does not accept your account password on the command line. Use an SSH key, a token or the GitHub CLI.

## A morning with two people

```bash
git fetch
git status
```

```
Your branch and 'origin/main' have diverged,
and have 1 and 2 different commits each, respectively.
```

You made one commit, and others made two. Look first, and then join:

```bash
git log --oneline --graph main origin/main
git pull --rebase        # place your one commit after theirs
npm test
git push
```

`--rebase` avoids a merge commit whose only message is "Merge branch main". It is safe here, because nobody else has your commit yet. If it stops with a conflict, solve it, `git add` the file and run `git rebase --continue`. `git rebase --abort` takes you back.

## Keeping a fork up to date

```bash
git remote add upstream https://github.com/original/project.git
git fetch upstream
git switch main
git merge upstream/main
git push origin main
```

Work on a branch, and never directly on your fork's `main`. Then this always remains a simple fast-forward.

Once in a while, clear away branches that no longer exist on the server with `git fetch --prune`.

## Try it

Clone one repository of yours into **two** folders and play two people. Commit in both, push from the first and then try from the second. Read the message, join the work and push. Repeat with a change to the same line. Which command showed you best what was going on?

? What is the difference between fetch and pull?
+ pull also merges; fetch only downloads
- They are the same
- fetch deletes local work
! Fetch is safe when you want to look first.
? Your push is rejected because others pushed first. What should you do?
+ Pull, then push again
- Force the push
- Delete the repository
! Forcing could erase their work.
? What is a fork?
+ Your own copy of someone else's repository on GitHub
- A type of commit
- A merge conflict
! You propose changes from it with a pull request.

# Branching and Merging
A **branch** is a separate line of work. You can try something without touching `main`, which should always work.

```bash
git switch -c contact-form     # create and move to it
# ...edit...
git add src/ContactForm.jsx
git commit -m "Add contact form"

git switch main
git pull                       # get the latest
git merge contact-form
git branch -d contact-form     # no longer needed
```

If `main` has not changed, Git just moves it forward, a **fast-forward**. If both have moved on, Git makes a **merge commit** that joins them.

Useful to know:

* `git branch` lists your branches, with a star on the current one.
* `git switch -` returns to the previous one.
* `git stash` puts unfinished changes aside, and `git stash pop` brings them back.

Name branches after their purpose, such as `fix-menu-on-mobile`. Keep each to one subject and merge it within a few days. The longer a branch lives, the harder it is to join.

In a team, you rarely merge on your own computer. You push the branch and open a pull request instead.

## The day's work, on a branch

You are building a contact form when somebody reports that the menu is broken on the live site:

```bash
git stash push -m "half a contact form"     # put it aside
git switch main && git pull
git switch -c fix-menu
# ...repair, test...
git commit -am "Fix menu that did not open on phones"
git push -u origin fix-menu                 # open a pull request

git switch contact-form
git stash pop                               # carry on where you were
```

The repair goes live without the unfinished form. That is what branches are for. Do not leave things in the stash for long, though. It is easy to forget, and a commit called "WIP" on your branch is safer.

## Looking before you merge

```bash
git log main..contact-form --oneline   # what would arrive?
git diff main...contact-form --stat    # which files would change?
```

With three dots, you see only what **your branch** has changed since it began. If the list contains files you do not recognise, find out why before you go on.

## Try it

Repeat the day above in a small project, with a form and an urgent repair. Merge the repair first and then bring `main` into the form's branch. Look at the graph with `git log --graph --oneline --all` after each step. Could you draw it from memory for a colleague?

? Why work on a branch?
+ To try changes without affecting main
- To save disk space
- To speed up the site
! main stays in working order.
? What does git stash do?
+ Puts unfinished changes aside
- Deletes the project
- Uploads files
! git stash pop brings them back.
? When does Git do a fast-forward?
+ When main has no new commits of its own
- When there is a conflict
- Every Friday
! It only has to move main ahead.

# Handling Merge Conflicts
A **conflict** happens when two branches change the same lines. Git stops and asks you to choose:

```
<<<<<<< HEAD
<h1>Welcome to Evolve</h1>
=======
<h1>Learn to build for the web</h1>
>>>>>>> new-homepage
```

The top part is from your current branch; the bottom is from the one coming in.

* Run `git status` to see which files are affected.
* Open each one and decide on the right **result**. It may be one side, the other, or a mix.
* Delete the three marker lines.
* Start the site and check that it works.
* `git add` the files, then `git commit`.

If you are lost, `git merge --abort` takes you back to the start.

VS Code shows buttons for each side. They are handy, but do not click without understanding. If you do not know why the other change was made, ask the person who made it.

For `package-lock.json`, do not edit by hand: take one version, run `npm install` and add the result.

A conflict is not a mistake; it is normal in teams. To have fewer: keep branches short, merge `main` often, avoid reformatting whole files along with other work, and tell each other what you are changing.

## A conflict in a component

```
<<<<<<< HEAD
<button className="btn" onClick={save} disabled={saving}>Save</button>
=======
<button className="btn btn-large" onClick={save}>Save changes</button>
>>>>>>> new-design
```

If you choose the lower side, the protection against double clicks is gone, and nobody notices until customers have two orders. If you choose the upper, the new design is missing. The right answer contains both:

```jsx
<button className="btn btn-large" onClick={save} disabled={saving}>Save changes</button>
```

Before you decide, look at what each side changed compared with the **original**. `git config --global merge.conflictStyle zdiff3` adds the original to every conflict, between the two versions. With that, most conflicts explain themselves.

## Afterwards

```bash
git diff --check          # any markers left?
npm run lint && npm test
npm run build
```

Then open the page and press the button. A merge can be free of markers and still be wrong, for instance when a CSS class was renamed on one side only.

## Try it

Create the conflict above in a small React project and solve it, first in the text and then in your editor's merge view. Switch on `zdiff3` and create another. Which way showed you most clearly what each person wanted? Finally, solve one **wrongly** on purpose. Which of your checks notices?

? What does Git need from you in a conflict?
+ A decision about the final text
- A new account
- A faster computer
! It cannot know which change is right.
? How do you go back to before the merge?
+ git merge --abort
- git push --force
- git init
! Then you can start again calmly.
? What helps to avoid conflicts?
+ Short branches and merging main often
- Working for a month before merging
- Editing the same file together
! Small differences are easy to join.

# Understanding Pull Requests
A **pull request (PR)** asks for your branch to be merged and gives others a chance to look first. It holds the changes, the discussion and the results of automatic checks.

```bash
git push -u origin contact-form
```

GitHub then offers a **Compare & pull request** button.

A good description is short:

```
What: adds a contact form to the home page
Why: visitors had no way to ask about courses
How to test: open /, send the form empty, then with valid details
Screenshots: phone and desktop
```

To get a quick and useful review:

* Keep it **small**, one subject at a time.
* Read your own changes first. You will find something.
* Open a **draft** if you want early advice.

When you get comments, thank the person, fix it or explain, and push again; the PR updates itself. Comments are about the code, not about you.

When you review others: run it, ask questions, be kind and precise, and say what is good.

Ways to merge: a **merge commit** keeps everything; **squash** makes the branch into one commit, for a tidy history; **rebase** places the commits on top. Many teams choose squash. Afterwards, delete the branch.

Write "Closes #12" in the description, and GitHub closes that issue when the PR is merged.

## Reviewing somebody's page

Run it. A review that only reads the code misses half:

```bash
git fetch origin
git switch contact-form
npm ci && npm run dev
```

Then spend five minutes on this list:

* 360 pixels wide: does anything overflow?
* Keyboard only: can I reach and use everything, and see where I am?
* An empty form, a very long name, pressing Send twice
* Slow connection: what do I see while waiting?
* Dark mode, if the site has one
* The console: any red lines?

And then the code: is the name clear, is anything repeated, is there a test for the difficult part?

## Comments that lead somewhere

* "When I press Send twice quickly, I get two messages. Could we disable the button while it is sending?" (a real fault, with a suggestion)
* "Optional: this could use our `Field` component." (clearly not urgent)
* "I like how the error stays beside the field." (also useful: do that again)

If you have more than about ten comments, talk to the person instead of writing them all down.

## Try it

Exchange pull requests with another learner. Go through the list and write at least three comments, one of them positive. When you receive theirs, answer every one: fixed, or not and why. Which comment improved your work the most? Add its question to your own checklist for next time.

? What should a pull request description explain?
+ What changed, why and how to test it
- Your whole career
- Nothing, the code is enough
! Reviewers need the reason and the steps.
? What does squash and merge do?
+ Turns the branch's commits into one
- Deletes the project
- Makes files smaller
! It keeps the history of main tidy.
? What is a draft pull request for?
+ Getting early advice on unfinished work
- Hiding code
- Deploying to production
! It shows that it is not ready to merge.

# Collaborative Workflows
Teams agree on a way of working, so that people do not get in each other's way.

**GitHub flow** suits most web teams:

* Take an issue and create a branch from `main`.
* Commit in small steps and open a PR early.
* Automatic checks run, and a teammate reviews.
* Merge. `main` is deployed.

**Trunk-based** development goes further: branches last a day at most, and unfinished work is hidden behind a feature flag. **Git flow**, with separate `develop` and release branches, suits software with numbered versions, but is heavy for websites. In **open source**, you work from a fork.

What helps in any of them:

* **Issues** describe the work, with one owner each.
* **Protected main**: no direct pushes, with a review and passing checks required.
* **A README** that takes a new person to a running project in ten minutes.
* **Automatic formatting** with Prettier and ESLint, so reviews are not about commas.
* **Clear commit messages**. Some teams use **Conventional Commits**: `feat: add contact form`, `fix: correct total`.

Talk before large changes. Ten minutes of conversation can save a week of work that nobody wanted.

Practise with a friend: one repository, two people, a small site. Protect `main`, open issues, review each other's PRs, and create a conflict on purpose. Employers value this experience.

## Checks that run by themselves

Agreements that nobody checks are forgotten in the first busy week. Let a machine do it, on each pull request:

```yaml
# .github/workflows/check.yml
name: check
on: pull_request
permissions:
  contents: read
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npm run lint
      - run: npm test
      - run: npm run build
```

In the repository's settings, require this check and one approval for `main`. Now a tired person on a Friday cannot break the site by accident.

## Splitting work so that nobody waits

A page for events, four people. Do not divide it into "HTML, CSS, JavaScript", since each would wait for the one before. Divide it into slices that can be **seen**: the list with invented data, the filter, the details page and saving an event. Agree on the shape of an event first and put it in a file. Everyone can start on the same morning.

Write down short decisions in the repository: "We use `date-fns`, because...". In three months, somebody will ask.

## Try it

With one or two others, plan a small site: five issues, each a visible slice, with an owner. Protect `main`, add the workflow and finish at least three pull requests. Afterwards, talk for ten minutes: where did someone have to wait, and what would you change next time?

? What is the usual first step in GitHub flow?
+ Create a branch from main
- Push straight to main
- Delete old issues
! Work then goes through a pull request.
? What does protecting main do?
+ Requires review and passing checks before merging
- Makes the code private
- Stops all changes
! Nobody can push to it directly by accident.
? Why use automatic formatting?
+ Reviews can focus on what matters
- It finds every bug
- It is required by Git
! Nobody has to argue about commas.

# Variables, Data Types, and Operators
**See it for yourself.** Guess each answer, then check in the console:

```js
"2" + 2          // "22"
"2" - 2          // 0
5 === "5"        // false
0.1 + 0.2        // 0.30000000000000004
typeof []        // "object"
```

Use `const` by default, `let` when the value must change, and leave `var` alone.

## Values that surprise you

```js
Number("")          // 0
Number("12 kg")     // NaN
Boolean("false")    // true: any text that isn't empty
null ?? "none"      // "none"
0 ?? 10             // 0
0 || 10             // 10
NaN === NaN         // false, so use Number.isNaN(x)
```

Everything from a form is text. Convert it at once and check it: `const qty = Number(input.value)`, and then `Number.isInteger(qty) && qty > 0`.

The difference between `??` and `||` matters with 0. If a discount of 0 is allowed, `discount || 10` quietly turns it into 10. `??` replaces only `null` and `undefined`.

## const does not freeze

```js
const user = { name: "Ada" };
user.name = "Bola";          // allowed: the object changes
// user = {};                // error: the name can't point elsewhere

const copy = { ...user, name: "Musa" };
console.log(user.name, copy.name);   // Bola Musa
```

For money, count in kobo. `0.1 + 0.2` shows why.

## Try it

Write a function that takes the text from an input and returns a price, or `null` if it is not a sensible one. Test it with `"1500"`, `"1,500"`, `""`, `"-5"`, `"abc"` and `" 20 "`. Then explain to someone why `"10" > "9"` is false and `10 > 9` is true.

? What does "2" + 2 give in JavaScript?
+ "22"
- 4
- An error
! With text on either side, + joins.
? What does === check that == does not?
+ The type as well as the value
- The length
- The spelling
! So 5 === "5" is false.
? Which keyword should you use for a value that is not reassigned?
+ const
- let
- var
! It prevents accidental reassignment.

# Control Flow and Logic
**See it for yourself.** Write a loop that prints the numbers 1 to 20, but "Evo" for multiples of 3, "lve" for multiples of 5 and "Evolve" for both.

```js
for (let i = 1; i <= 20; i++) {
  if (i % 15 === 0) console.log("Evolve");
  else if (i % 3 === 0) console.log("Evo");
  else if (i % 5 === 0) console.log("lve");
  else console.log(i);
}
```

Why must the check for 15 come first?

## Leaving early keeps code flat

```js
function canEnrol(student, course) {
  if (!student.verified) return "Confirm your email first";
  if (course.places === 0) return "This course is full";
  if (student.courses.includes(course.id)) return "You are already enrolled";
  return null;
}
```

Each special case is dealt with and gone. With nested `if`s, the last line would stand four levels deep, and you would have to remember all four conditions while reading it.

When you only choose between values, a table is clearer than many branches:

```js
const messages = {
  pending: "Waiting for payment",
  paid: "You have a place",
  cancelled: "This booking was cancelled",
};
const text = messages[status] ?? "Unknown status";
```

## Loops

Use `for...of` to go through a list. Use `map`, `filter`, `find`, `some` and `every` when they say what you mean: `students.some((s) => s.age < 16)` can be read like a sentence. Avoid `for...in` on arrays.

Be careful with `=` in a condition. `if (status = "paid")` **assigns** and is always true. A linter catches it.

## Try it

Write a function that returns a delivery price: free above ₦20,000, ₦1,500 in Lagos, ₦2,500 elsewhere, and a message if the city is missing. Use early returns. Test the borders: exactly 20,000, for example. Then rewrite a nested `if` from an old exercise in the same style and compare them.

? What does && mean?
+ Both conditions must be true
- Either may be true
- Neither is true
! The || operator means either.
? What does break do in a loop?
+ Ends the loop
- Skips to the next round
- Pauses for a second
! continue skips to the next round.
? What causes an infinite loop?
+ The condition never becomes false
- Too many variables
- Using const
! Make sure something changes each time round.

# Functions and Scopes
**See it for yourself.** This function remembers its own count. That is a **closure**:

```js
function makeCounter() {
  let count = 0;
  return () => ++count;
}

const next = makeCounter();
next(); // 1
next(); // 2
```

## Small, honest functions

```js
export function total(items, { discount = 0, delivery = 0 } = {}) {
  const goods = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  return Math.round(goods * (1 - discount)) + delivery;
}

total([{ price: 1500, qty: 2 }]);                              // 3000
total([{ price: 1500, qty: 2 }], { discount: 0.1, delivery: 500 });  // 3200
```

It uses only what it is given and changes nothing outside. Such a **pure** function is easy to test and can be used anywhere. Named options are clearer than `total(items, 0.1, 500)`, where nobody remembers which number means what.

## A closure doing useful work

```js
function debounce(fn, ms = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}
const search = debounce((text) => console.log("searching for", text));
search("r"); search("ri"); search("rice");     // logs once: rice
```

`timer` lives on between the calls and is hidden from everyone else. Nothing outside can disturb it.

An arrow function has no `this` of its own, which is usually what you want inside a callback. For methods of an object, use the ordinary short form.

## Try it

Use `debounce` with a search field and count the calls with and without it. Then take a function of more than 30 lines and split it into three with good names. Did you find one that needs nothing from outside? Write two tests for it.

? What does return do?
+ Sends a value back and ends the function
- Starts the function again
- Prints to the screen
! Without it, a function gives undefined.
? A variable is declared with let inside a block. Where can you use it?
+ Only inside that block
- Everywhere
- In other files
! That is block scope.
? What is a closure?
+ A function that keeps access to variables around it
- The end of a file
- A closed browser tab
! It is how makeCounter remembers its count.

# Arrays and Objects
**See it for yourself.** Work out a total with a cart of your own:

```js
const cart = [
  { item: "Shirt", price: 8000, qty: 2 },
  { item: "Cap", price: 3500, qty: 1 },
];

const total = cart.reduce((sum, line) => sum + line.price * line.qty, 0);
const names = cart.filter((line) => line.price > 5000).map((line) => line.item);
// total is 19500, names is ["Shirt"]
```

## Changing without damaging

React and many other tools notice a change only if you create something **new**:

```js
const cart = [{ id: 1, qty: 1 }, { id: 2, qty: 3 }];

const added   = [...cart, { id: 3, qty: 1 }];
const removed = cart.filter((line) => line.id !== 2);
const changed = cart.map((line) => (line.id === 1 ? { ...line, qty: 2 } : line));
const sorted  = cart.toSorted((a, b) => b.qty - a.qty);
```

`cart` is the same as before. `sort()`, `push()` and `splice()` change the original, which is a common cause of "why has the other list changed as well?"

The spread `...` copies only the **top level**. For everything inside, use `structuredClone(value)`.

## Grouping

```js
const sales = [
  { city: "Lagos", amount: 4 }, { city: "Kano", amount: 2 }, { city: "Lagos", amount: 5 },
];
const byCity = Object.groupBy(sales, (s) => s.city);
const totals = Object.entries(byCity).map(([city, list]) => ({
  city, amount: list.reduce((sum, s) => sum + s.amount, 0),
}));
console.log(totals);   // Lagos 9, Kano 2
```

Remember that `sort()` without a function sorts as **text**: `[10, 9, 1].sort()` gives `[1, 10, 9]`. For names with accents, use `a.localeCompare(b)`.

## Try it

Make a list of ten products with a category and a price. Without changing it, produce: the three cheapest, the average price by category and a version in which everything costs 10 percent more. At the end, check that the original is untouched. How did you prove it?

? Which method makes a new array by changing each item?
+ map
- push
- pop
! filter keeps only some of the items.
? What is the index of the first item in an array?
+ 0
- 1
- -1
! So the last is at length minus 1.
? How do you make a copy of an array with one item added?
+ [...items, newItem]
- items.push(newItem)
- items = newItem
! The original stays unchanged.

# DOM Manipulation and Traversal
**See it for yourself.** Run this in the console on any page:

```js
const note = document.createElement("p");
note.textContent = "Added with JavaScript";
document.body.prepend(note);
```

Use `textContent` for text. With `innerHTML`, text typed by a user could run as code, which is a security hole called XSS.

## Drawing a list from data

```html
<ul id="courses"></ul>
<template id="course">
  <li><a></a> <span class="weeks"></span></li>
</template>
```

```js
const list = document.querySelector("#courses");
const template = document.querySelector("#course");

function draw(courses) {
  const rows = courses.map((c) => {
    const row = template.content.cloneNode(true);
    const link = row.querySelector("a");
    link.textContent = c.title;
    link.href = `/courses/${encodeURIComponent(c.id)}`;
    row.querySelector(".weeks").textContent = `${c.weeks} weeks`;
    return row;
  });
  list.replaceChildren(...rows);
}

draw([{ id: "frontend", title: "Frontend", weeks: 12 }]);
```

The structure stays in HTML, the data stays data, and `textContent` makes it safe. `replaceChildren` inserts everything in one step, which is quicker than adding rows one by one.

This pattern, "take the data and draw it again", is the central idea of React. Once you have done it by hand, React will feel familiar.

## Moving around

`element.closest(".card")` looks upwards, `querySelector` downwards. If `querySelector` returns `null`, either the selector is wrong or the script ran before the element existed: use `defer`.

## Try it

Draw ten courses from an array and add a text field that filters them as you type. Show "Nothing found" when the list is empty. Put `<b>Hi</b>` into a title: does it appear as text? Then sort the list with a button. How much of the code did you have to change?

? What does document.querySelector(".btn") return?
+ The first element with the class btn
- Every element with that class
- The number of buttons
! querySelectorAll returns all of them.
? Which is safer for showing text typed by a user?
+ textContent
- innerHTML
- outerHTML
! It never treats the text as HTML.
? What does parentNode give you?
+ The element that contains this one
- The next element
- The first child
! It moves one step up the tree.

# Event Handling and Listeners
An **event** is something that happens on a page: a click, a key press, a form being sent. An **event listener** is a function that runs when it does.

```js
const form = document.querySelector("#signup");

form.addEventListener("submit", (event) => {
  event.preventDefault();                 // do not reload the page
  const email = new FormData(form).get("email");
  console.log(`Signing up ${email}`);
});
```

The `event` object describes what happened. `event.target` is the element it happened on.

Events **bubble**: a click on a button also reaches its parents. So one listener on a list can serve every item in it, including those added later. This is **event delegation**:

```js
list.addEventListener("click", (event) => {
  const button = event.target.closest("button.delete");
  if (button) button.closest("li").remove();
});
```

For typing or scrolling, which fire many times a second, wait for a pause before doing heavy work. That is called **debouncing**.

Use real `<button>` elements. A `div` with a click listener does not work from the keyboard.

## A menu that works for everyone

```js
const button = document.querySelector("#menu-button");
const menu = document.querySelector("#menu");

function setOpen(open) {
  menu.hidden = !open;
  button.setAttribute("aria-expanded", String(open));
}

button.addEventListener("click", () => setOpen(menu.hidden));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !menu.hidden) {
    setOpen(false);
    button.focus();                       // take people back to where they were
  }
});

document.addEventListener("click", (event) => {
  if (!menu.contains(event.target) && !button.contains(event.target)) setOpen(false);
});
```

One function changes everything that has to do with "open", so the attribute and the menu can never disagree. A real `button` already reacts to Enter and the space bar.

## Listening politely

* Remove what you no longer need. An `AbortController` can remove many at once: pass `{ signal }` to each listener and call `controller.abort()`.
* `{ once: true }` listens a single time.
* Use `preventDefault()` only for what you replace. Stopping scrolling or right-clicks annoys people.
* For "is it visible yet?", use `IntersectionObserver` and not `scroll`.

## Try it

Build the menu and test it with a mouse, with only the keyboard and on a phone. Then add a list in which every row has a delete button, with **one** listener for the entire list. Add a new row afterwards. Does its button work? Explain why to someone who has put a listener on every button.

? What does event.preventDefault() do on a form's submit event?
+ Stops the page from reloading
- Deletes the form
- Sends the form twice
! You can then handle the data in JavaScript.
? What is event delegation?
+ One listener on a parent handles events from its children
- Asking a colleague to write code
- Adding a listener to each item
! It works because events bubble up.
? Why use a button rather than a div for clicks?
+ It works with the keyboard and screen readers
- A div cannot have a listener
- Buttons load faster
! That behaviour is built in.

# Error Handling with Try/Catch
Some code can fail for reasons you cannot control. `try...catch` lets you deal with that instead of stopping everything.

```js
function readSettings() {
  try {
    return JSON.parse(localStorage.getItem("settings")) ?? {};
  } catch (error) {
    console.warn("Settings were damaged, using defaults", error);
    return {};
  }
}
```

A `finally` block runs either way. It is a good place to hide a loading message.

You can raise your own errors:

```js
function withdraw(balance, amount) {
  if (amount > balance) throw new Error("Not enough money");
  return balance - amount;
}
```

Things to know:

* `try` catches errors in asynchronous code only if you `await` it.
* Keep the `try` block small, so you know what failed.
* Never leave `catch` empty. A hidden error is harder to find than a loud one.
* Show people what they can do, and keep technical details in the console.

Do not use it for ordinary checks. If a field may be empty, use `if`.

## Three kinds of trouble, three answers

```js
async function loadProfile(id) {
  let response;
  try {
    response = await fetch(`/api/profiles/${id}`);
  } catch {
    return { state: "offline" };              // expected: no connection
  }
  if (response.status === 404) return { state: "missing" };   // expected, too
  if (!response.ok) throw new Error(`Profile ${id}: ${response.status}`);  // not expected
  return { state: "ready", profile: await response.json() };
}
```

What you expect becomes an ordinary result that the page can show. What you do not expect is thrown on, to a place that reports it. If everything is caught and turned into "Something went wrong", you will never hear about real faults.

When you throw a new error, keep the reason: `throw new Error("Could not save the order", { cause: error })`. The console then shows both.

## A safety net for the rest

```js
window.addEventListener("error", (e) => report(e.error));
window.addEventListener("unhandledrejection", (e) => report(e.reason));
```

`report` could send it to a service such as Sentry, with the version of your site. Leave out what people typed.

## Try it

Write a function that reads settings from `localStorage`, and test it with nothing, with valid JSON, with damaged JSON and with valid JSON of the wrong shape (`"5"`). What should each return? Then forget an `await` inside a `try` on purpose. Is the error caught? Explain what you see in the console.

? When does a finally block run?
+ Whether or not there was an error
- Only after an error
- Only after success
! It suits tidying up.
? What must you do to catch an error from an async function?
+ await it inside the try block
- Call it twice
- Use var
! Otherwise the error happens after try has finished.
? What is wrong with an empty catch block?
+ It hides problems
- It is slow
- It causes a syntax error
! At least log the error.

# Introduction to Web Components
**See it for yourself.** Paste this into a page and use `<hello-card name="Amina"></hello-card>` anywhere in it:

```js
class HelloCard extends HTMLElement {
  connectedCallback() {
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = "<style>p { color: teal; }</style><p></p>";
    root.querySelector("p").textContent = `Hello, ${this.getAttribute("name")}`;
  }
}
customElements.define("hello-card", HelloCard);
```

## One that uses the page's own HTML

```html
<copy-text>
  <code>npm install</code>
  <button type="button">Copy</button>
</copy-text>
```

```js
class CopyText extends HTMLElement {
  connectedCallback() {
    const button = this.querySelector("button");
    const code = this.querySelector("code");
    button?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = "Copied";
      } catch {
        button.textContent = "Press Ctrl + C";
      }
      setTimeout(() => (button.textContent = "Copy"), 2000);
    });
  }
}
customElements.define("copy-text", CopyText);
```

There is no shadow DOM here. The text and the button stand in the HTML, so they are visible before the script arrives and can be styled as usual. The element only adds behaviour. This is called **progressive enhancement**.

## When are they a good choice?

When something must work in several projects with different frameworks, or on a simple page with none at all. Inside a single React app, React components are easier. The shadow DOM protects your styles from the page, but it also makes forms, fonts and themes harder, so use it when you truly need that wall.

The name must contain a hyphen, so that it can never clash with a future HTML element.

## Try it

Put `copy-text` on a page three times. Do they disturb one another? Then write a `<count-down to="2026-12-31">` element and stop its timer in `disconnectedCallback`. Remove it from the page and check that the timer has really stopped.

? What does the Shadow DOM do?
+ Keeps a component's styles and markup separate
- Adds a shadow to a box
- Speeds up the network
! Its styles do not leak out to the page.
? What must a custom element's name contain?
+ A hyphen
- A capital letter
- A number
! This keeps it apart from built-in elements, as in user-card.
? Which three technologies make up Web Components?
+ Custom Elements, Shadow DOM and HTML Templates
- HTML, HTTP and DNS
- React, Vue and Angular
! They are built into the browser.

# Introduction to Asynchronous JavaScript
JavaScript does one thing at a time. If it waited for a slow server, the page would freeze. So slow work is started, and JavaScript carries on; the result is dealt with later. That is **asynchronous** code.

```js
console.log("1");
setTimeout(() => console.log("2"), 0);
console.log("3");
// prints 1, 3, 2
```

Even with a delay of 0, the callback waits until the current code has finished. The part that decides what runs next is the **event loop**.

A **promise** stands for a result that will come later. It is *pending*, then either *fulfilled* or *rejected*.

```js
fetch("/api/courses")
  .then((response) => response.json())
  .then((courses) => console.log(courses.length))
  .catch((error) => console.error("Could not load courses", error));
```

`async` and `await` say the same in a way that reads from top to bottom:

```js
async function showCourses() {
  const response = await fetch("/api/courses");
  const courses = await response.json();
  console.log(courses.length);
}
```

`await` pauses only that function, not the whole page.

## Predict the order

```js
console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
(async () => {
  console.log("D");
  await null;
  console.log("E");
})();
console.log("F");
// A D F C E B
```

Read it like this: first everything that is not waiting (A, D, F). An `async` function runs normally up to its first `await`. Then the promises, in the order in which they queued up (C, E). Timers come last (B).

You do not need to win quizzes. But you should know that nothing can interrupt running code, and that a promise is always dealt with later, never at once.

## Why pages freeze

A loop that calculates for two seconds blocks clicks, typing and scrolling, and `async` in front of the function changes nothing about that. Split long work into pieces and give the browser a turn between them:

```js
async function processAll(rows, work) {
  let last = performance.now();
  for (const row of rows) {
    work(row);
    if (performance.now() - last > 30) {
      await new Promise((resolve) => setTimeout(resolve, 0));
      last = performance.now();
    }
  }
}
```

For very heavy work, use a **Web Worker**, which runs beside the page.

## Try it

Write down the order for a snippet of your own with a timer, a promise and two logs, and then run it. Next, block a page with a long loop and try to type in a field. Use `processAll` instead and compare. What would you show people while it works?

? What does this print: log 1, setTimeout(log 2, 0), log 3?
+ 1, 3, 2
- 1, 2, 3
- 2, 1, 3
! The timer's callback waits for the current code to finish.
? What are the three states of a promise?
+ Pending, fulfilled and rejected
- Open, closed and locked
- Start, middle and end
! It settles only once.
? Does await freeze the whole page?
+ No, only that function pauses
- Yes, always
- Yes, on phones
! Other code and clicks keep working.

# Introduction to APIs and RESTful Principles
An **API** lets one program ask another for data or actions. A weather app does not measure rain; it asks a weather service's API.

**REST** is the most common style on the web. Everything is a **resource** with an address, and the HTTP method says what to do:

* `GET /courses`: list them
* `GET /courses/12`: get one
* `POST /courses`: create
* `PATCH /courses/12`: change part of it
* `DELETE /courses/12`: remove

Notice that addresses use **nouns**. `/getCourses` is not REST style, because GET already says that.

A response has a status code and usually JSON:

```json
{ "id": 12, "title": "Frontend", "lessons": 63 }
```

Codes you will meet: 200 OK, 201 created, 400 bad request, 401 not signed in, 403 not allowed, 404 not found, 429 too many requests, 500 server error.

Each request must carry all it needs, often including a **token**, because the server does not remember the last one.

As a frontend developer, read the documentation for the address, method, needed fields and possible errors. Try requests in Postman, or on a free practice API such as `https://jsonplaceholder.typicode.com/posts`. Never put a secret key in frontend code; anyone can read it.

## Reading documentation with a plan

You find a free API for books. Before you write any code, answer six questions:

1. **Address**: what is the base, and which path do I need?
2. **Key**: do I need one, and may it be visible in a browser?
3. **Input**: which parameters, and which are required?
4. **Output**: what does one example answer look like?
5. **Errors**: how do they look?
6. **Limits**: how many requests, and is it allowed for my purpose?

Then try it without a page:

```bash
curl "https://jsonplaceholder.typicode.com/posts/1"
curl -i "https://jsonplaceholder.typicode.com/posts/99999"
```

The second shows what "not found" looks like. Knowing that now saves you surprises later.

## If the key must be secret

A page that sends a secret key gives it to every visitor. The Network tab shows it. Put a small function on your own server between them: your page asks `/api/weather?city=Lagos`, and the server adds the key and passes the answer on. This also lets you store answers for ten minutes, so that a thousand visitors cause one request.

## Try it

Choose a public API and answer the six questions. Make three requests with `curl`: a normal one, one with a mistake and one for something that does not exist. Write down the statuses. Then draw a page that uses the data and note what it shows while waiting, when nothing is found and when the service is down.

? Which request would remove course 12?
+ DELETE /courses/12
- GET /courses/12
- POST /delete-course
! The method says what to do with the resource.
? What does 401 mean?
+ You are not signed in
- The page moved
- The server crashed
! 403 means you are signed in but not allowed.
? Can a secret API key be hidden in frontend code?
+ No, anyone can read it
- Yes, if it is minified
- Yes, in a variable
! Keep it on a server.

# Using the Fetch API for Data Requests
`fetch` sends requests from the browser.

```js
async function getPosts(userId) {
  const params = new URLSearchParams({ userId });
  const response = await fetch(`https://jsonplaceholder.typicode.com/posts?${params}`);
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
}
```

To send data:

```js
const response = await fetch("/api/enrolments", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ course: "frontend", start: "January" }),
});
```

Points that catch people out:

* `fetch` does **not** fail on a 404 or 500, only when there is no answer at all. Check `response.ok`.
* `response.json()` also returns a promise, so `await` it. You can read the body only once.
* The body must be text: use `JSON.stringify`.
* `URLSearchParams` takes care of spaces and special characters.

In React, cancel a request that is no longer needed:

```jsx
useEffect(() => {
  const controller = new AbortController();
  fetch(`/api/courses/${id}`, { signal: controller.signal })
    .then((r) => r.json())
    .then(setCourse)
    .catch((e) => e.name !== "AbortError" && setError(e));
  return () => controller.abort();
}, [id]);
```

In real projects, a library such as TanStack Query handles this, with caching as well.

## Search as you type, without a mess

```js
const input = document.querySelector("#q");
const results = document.querySelector("#results");
let controller;
let timer;

input.addEventListener("input", () => {
  clearTimeout(timer);
  timer = setTimeout(() => search(input.value.trim()), 300);
});

async function search(text) {
  controller?.abort();                       // the previous question no longer matters
  if (text === "") return results.replaceChildren();
  controller = new AbortController();
  try {
    const params = new URLSearchParams({ q: text });
    const response = await fetch(`/api/courses?${params}`, { signal: controller.signal });
    if (!response.ok) throw new Error(String(response.status));
    show(await response.json());
  } catch (error) {
    if (error.name !== "AbortError") showProblem();
  }
}
```

It waits until typing pauses, and it cancels the old request. Without the second part, the slow answer to "ri" may arrive **after** the one for "rice", and the page shows the wrong results. This happens rarely on your fast connection and often on a phone in a bus.

## Sending a file

```js
const data = new FormData(form);              // includes chosen files
await fetch("/api/photos", { method: "POST", body: data });
```

Do not set the `Content-Type` here. The browser does it, and yours would be incomplete.

## Try it

Build the search with any public API. Set the network to "Slow 4G" and type quickly. Then remove `abort()` and see whether you can get wrong results. Finally, handle three states visibly: searching, nothing found and failed.

? When does fetch itself throw an error?
+ When no answer comes back, as with no connection
- On every 404
- On every 500
! Check response.ok for the others.
? What must you do to an object before sending it as JSON?
+ JSON.stringify it
- Nothing
- Turn it into HTML
! The body must be text.
? What is AbortController for?
+ Cancelling a request
- Speeding up a server
- Saving a file
! It stops an old answer from replacing a newer one.

# Asynchronous JavaScript with async/await
An `async` function always returns a promise. Inside it, `await` waits for a promise and gives you its value.

```js
async function loadDashboard(userId) {
  const user = await getUser(userId);
  const [courses, messages] = await Promise.all([
    getCourses(user.id),
    getMessages(user.id),
  ]);
  return { user, courses, messages };
}
```

The user must come first, since the others need the ID. The other two do not depend on each other, so `Promise.all` runs them **together**. If each takes one second, that saves a second. Waiting in turn for things that could run together is the commonest cause of slow pages.

If one part may fail without spoiling the rest, use `Promise.allSettled`:

```js
const results = await Promise.allSettled([getCourses(id), getMessages(id)]);
const courses = results[0].status === "fulfilled" ? results[0].value : [];
```

Common mistakes:

* Forgetting `await`. You then have a promise, not the data; look for `[object Promise]` on screen.
* `forEach` with an async function. It does not wait. Use `for...of`, or `Promise.all` with `map`.
* No error handling. Put `try...catch` around it, or let the caller deal with it on purpose.

`await` works only in `async` functions and at the top level of modules.

## Finding the waterfall

A page takes 1.8 seconds. In the Network tab, four requests stand like stairs, each beginning when the one before ends:

```js
const user = await getUser();              // 450 ms
const courses = await getCourses();        // 450 ms
const news = await getNews();              // 450 ms
const ads = await getAds();                // 450 ms
```

Do they need one another? Only `getCourses` needs the user. So:

```js
const newsLater = getNews();               // starts now
const adsLater = getAds().catch(() => null);   // may fail quietly
const user = await getUser();
const [courses, news, ads] = await Promise.all([getCourses(user.id), newsLater, adsLater]);
```

That takes about 0.9 seconds instead of 1.8. A promise begins its work when you **create** it, and not when you `await` it.

One warning: if you start promises early and something else fails before you `await` them, their own errors have no handler. Add a `catch`, as for the ads, or start them together in one `Promise.all`.

## Limits

Do not send 500 requests at once. Work in groups, or better, ask the API for a way to load many things in one request.

## Try it

Write four functions that wait 450 milliseconds each and return something. Measure both versions with `console.time`. Then let the news fail: what does the visitor get in each version? Decide which parts of a page are essential and which may be missing, and build that into the code.

? What does an async function always return?
+ A promise
- A string
- Nothing
! The caller can await it.
? Two requests do not depend on each other. How should you run them?
+ Together with Promise.all
- One after the other
- With forEach
! It takes only as long as the slowest one.
? You see [object Promise] on the page. What is likely missing?
+ await
- A semicolon
- A closing tag
! You are showing the promise instead of its value.

# Handling JSON Data and Response Objects
**JSON** is text that looks like JavaScript objects. It allows strings, numbers, true, false, null, arrays and objects. Names and strings need **double quotes**, and there are no comments, no comma after the last item, and no dates.

```js
const text = '{"name":"Amina","courses":["frontend"]}';
const user = JSON.parse(text);        // text to object
JSON.stringify(user, null, 2);        // object to tidy text
```

What `fetch` gives you is a **Response** object, not the data:

```js
const response = await fetch("/api/user");
response.status;                        // 200
response.ok;                            // true for 200 to 299
response.headers.get("content-type");   // "application/json"
const data = await response.json();     // now the data
```

There are also `.text()` and `.blob()` for text and files.

Data from outside may not be as you expect. Protect yourself:

```js
const city = data.address?.city ?? "Unknown";
const joined = new Date(data.joinedAt).toLocaleDateString("en-NG");
```

`?.` stops safely if something is missing, and `??` gives a fallback for null or undefined.

If you see `Unexpected token '<'`, the server sent an HTML page, often an error page, instead of JSON. Look at the reply in the Network tab. For important data, check its shape with a library such as Zod.

## Checking what arrives

```js
import { z } from "zod";

const Course = z.object({
  id: z.string(),
  title: z.string().min(1),
  weeks: z.number().int().positive(),
  startsAt: z.iso.datetime().nullable(),
});

export function readCourses(data) {
  const result = z.array(Course).safeParse(data);
  if (result.success) return result.data;
  console.error(result.error.issues.slice(0, 3));
  throw new Error("The course list has an unexpected shape");
}
```

If the backend renames `weeks` to `duration`, you learn it here, with the exact field, and not from a page that shows "undefined weeks" to visitors.

Then turn the data into what your page needs, in one place:

```js
const toCard = (c) => ({
  id: c.id,
  title: c.title,
  length: `${c.weeks} ${c.weeks === 1 ? "week" : "weeks"}`,
  starts: c.startsAt
    ? new Intl.DateTimeFormat("en-NG", { dateStyle: "medium", timeZone: "Africa/Lagos" }).format(new Date(c.startsAt))
    : "Start any time",
});
```

Your components know nothing about the API's names. If it changes, you repair one function.

Dates are text in JSON. Very large numbers lose their last digits, so good APIs send long ids as text.

## Try it

Take the answer of a public API and write a schema and a `toCard` function for it. Test them with a missing field, a wrong type and an empty list. Then look at a date in your own time zone and in another. Are both right?

? Which is valid JSON?
+ {"name": "Amina"}
- {name: "Amina"}
- {'name': 'Amina'}
! Names and strings need double quotes.
? What does "Unexpected token '<'" usually mean?
+ The server returned HTML instead of JSON
- The internet is off
- The JSON is too long
! The < is the start of an HTML page.
? What does data.address?.city do if address is missing?
+ Gives undefined instead of an error
- Stops the program
- Creates an address
! Add ?? to supply a fallback.

# Error Handling for API Calls
Requests fail in different ways, and each needs its own answer:

* **No answer**: offline or timed out. "Check your connection and try again."
* **400 or 422**: something in the form is wrong. Show it beside the field.
* **401**: signed out. Go to sign-in and return afterwards.
* **403**: not allowed. Say so; trying again will not help.
* **404**: it does not exist.
* **429**: too many requests. Wait, then retry.
* **500 and above**: the server's fault. Offer to try again.

Put this in one place:

```js
export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export async function api(path, options) {
  let response;
  try {
    response = await fetch(`/api${path}`, { signal: AbortSignal.timeout(10_000), ...options });
  } catch {
    throw new ApiError(0, "Can't reach the server. Check your connection.");
  }
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new ApiError(response.status, body.message ?? "Something went wrong. Please try again.");
  }
  return response.status === 204 ? null : response.json();
}
```

**Retry** only what is safe to repeat. Reading is; a payment is not, unless the server can spot repeats. Wait longer each time: 1, 2, then 4 seconds.

Keep what people typed. Losing a long message because of a failed request is unforgivable. Test it by choosing **Offline** in the Network tab.

## Connecting errors to the screen

```jsx
function CourseList() {
  const [state, setState] = useState({ status: "loading" });

  const load = useCallback(async () => {
    setState({ status: "loading" });
    try {
      setState({ status: "ready", courses: await api("/courses") });
    } catch (error) {
      setState({ status: "failed", error });
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  if (state.status === "loading") return <p role="status">Loading courses…</p>;
  if (state.status === "failed") {
    const { error } = state;
    return (
      <div role="alert">
        <p>{error.message}</p>
        {(error.status === 0 || error.status >= 500) && <button onClick={load}>Try again</button>}
      </div>
    );
  }
  return <ul>{state.courses.map((c) => <li key={c.id}>{c.title}</li>)}</ul>;
}
```

One `status` instead of three separate values. With `loading`, `error` and `data` side by side, there are combinations that make no sense, such as "loading" and "failed" at once. Here they cannot occur. And "Try again" appears only if trying again could help.

## Repeating politely

Wait longer each time and add a little chance: `delay * (0.5 + Math.random())`. Otherwise, after a failure, a thousand browsers return in the same second and knock the server over again. If the answer contains `Retry-After`, do as it says.

## Try it

Build the component with the `api` function from this lesson. Produce five situations: normal, empty, offline, 404 and 500. (Chrome's Network tab can replace a response with one of your own.) Read each message aloud. Would your aunt know what to do? Rewrite the weakest one.

? A request returns 403. What should you do?
+ Tell the person they do not have access
- Keep retrying
- Clear the page
! Repeating it gives the same result.
? Which request should not be retried automatically?
+ Making a payment
- Loading a list
- Reading a profile
! It could charge the person twice.
? How can you test what happens with no connection?
+ Choose Offline in the browser's Network tab
- Wait for a power cut
- Delete the code
! Check that your message appears and typed text stays.

# Understanding CORS (Cross-Origin Resource Sharing)
An **origin** is the protocol, domain and port together. `https://evolve.com` and `https://api.evolve.com` are different origins, and so are `http://localhost:3000` and `http://localhost:4000`.

For safety, browsers do not let a page read answers from another origin. This is the **same-origin policy**. Without it, any site you visit could read your email in another tab. **CORS** lets a *server* make exceptions:

```
Access-Control-Allow-Origin: https://evolve.com
```

For requests other than simple ones, for example with JSON or an `Authorization` header, the browser first asks permission with an `OPTIONS` request, called a **preflight**.

When you see "blocked by CORS policy":

* The fix is on the **server**, not in your fetch code. If it is yours, allow your origin:

```js
app.use(cors({ origin: "https://evolve.com" }));
```

* If it is not yours, call it from **your own server** and let your page talk to that.
* In development, use your tool's **proxy**, such as `server.proxy` in Vite.
* Look at the status as well. A crash on the server can show up as a CORS error.

Do not use `mode: "no-cors"`. It hides the message but also hides the answer. Browser extensions that turn CORS off help only you, not your users.

CORS protects **users in browsers**. Tools such as Postman ignore it, so it does not replace signing in.

## Three cases, three solutions

**1. Your own API, during development.** Your page runs on port 5173 and the API on 3000. Let the development server pass the requests on:

```js
// vite.config.js
import { defineConfig } from "vite";
export default defineConfig({
  server: { proxy: { "/api": "http://localhost:3000" } },
});
```

The page asks `/api/courses` on its **own** origin, and there is no CORS question at all. Many teams do the same in production.

**2. Your own API on another domain.** The server names your page's origin. If cookies are involved, both sides must agree: `credentials: "include"` in `fetch`, `Access-Control-Allow-Credentials: true` in the answer and an exact origin instead of `*`.

**3. Somebody else's API.** If its documentation does not mention browsers, it is meant for servers. Write a small function on your own server that asks for you.

## Finding the cause in one minute

Open the Network tab and look for the request. Is there an `OPTIONS` before it? Did that one succeed? Does the answer contain `Access-Control-Allow-Origin`, and is it **exactly** your origin, including `https` and without a slash at the end? If the header is missing and the status is 500, forget about CORS and read the server's log.

## Try it

Start a small API on port 3000 and a page on 5173. Cause the error, read the complete message and solve it once with the proxy and once with a header. Then send a custom header and watch the preflight appear. Explain to a friend why `curl` had no trouble at any time.

? Where is a CORS problem fixed?
+ On the server that sends the response
- In the CSS
- In the user's browser settings
! The server decides which origins may read it.
? Which pair has different origins?
+ http://localhost:3000 and http://localhost:4000
- https://evolve.com/a and https://evolve.com/b
- https://evolve.com and https://evolve.com/
! The port is part of the origin.
? What does mode: "no-cors" do?
+ Prevents you from reading the response
- Fixes the problem
- Makes it faster
! It hides the error but gives you nothing useful.

# Introduction to React and JSX
**React** builds interfaces out of components. You describe what the screen should look like for the current data, and React updates the page when the data changes.

**JSX** lets you write markup inside JavaScript:

```jsx
function Greeting({ name }) {
  const hour = new Date().getHours();
  return (
    <section className="greeting">
      <h2>{hour < 12 ? "Good morning" : "Hello"}, {name}</h2>
      <p>You have {3 + 2} lessons left.</p>
    </section>
  );
}
```

Differences from HTML:

* Curly brackets hold any JavaScript expression.
* `class` becomes `className`, and `for` becomes `htmlFor`.
* Every tag must be closed: `<img />`, `<br />`.
* A component returns one parent element. Use `<>...</>` if you do not want an extra one.
* Component names begin with a capital letter.

To start a project:

```bash
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev
```

For full websites, frameworks such as **Next.js** add pages, data loading and server rendering. JSX is turned into ordinary JavaScript before it reaches the browser, and text inside `{}` is made safe automatically.

## What React really does

You write what the screen should look like **for this data**:

```jsx
import { useState } from "react";

export default function Likes() {
  const [likes, setLikes] = useState(0);
  return (
    <button onClick={() => setLikes((n) => n + 1)}>
      {likes === 0 ? "Be the first to like this" : `${likes} ${likes === 1 ? "like" : "likes"}`}
    </button>
  );
}
```

There is no "find the button and change its text". A click changes `likes`, React calls the function again, compares the new result with the last one and changes only what is different on the page.

That is why a component must be a **calculation**. The same props and state must give the same result, and it must not change anything outside while it is drawing. In development, React's strict mode calls your components twice to expose mistakes, so do not be alarmed by doubled logs.

## Common first errors

* `onClick={save()}` runs at once. Write `onClick={save}`.
* "Objects are not valid as a React child": you put a whole object in `{}`. Show one of its fields.
* Nothing appears: the function has no `return`, or there is a line break directly after it.
* `style="color: red"` must be `style={{ color: "red" }}`.

## Try it

Start a project with Vite and build a card with your name, a picture and a list of three hobbies from an array. Add the like button. Then produce each of the four errors above and note the message. Which would you recognise at once next time?

? How do you set a CSS class in JSX?
+ className
- class
- css
! class is a reserved word in JavaScript.
? What goes inside curly brackets in JSX?
+ A JavaScript expression
- Only text
- A CSS rule
! For example a variable or a calculation.
? How must a component's name begin?
+ With a capital letter
- With a number
- With a hyphen
! Lower-case names are treated as HTML tags.

# Component-Based Architecture
A React app is a tree of **components**, each looking after one part of the screen. A course page might be:

```
CoursePage
├─ Header
├─ CourseSummary
└─ LessonList
   ├─ LessonItem
   └─ LessonItem
```

To find the components, take a picture of the screen and draw a box round each part that has its own job.

Components are combined with `children`:

```jsx
function Card({ title, children }) {
  return (
    <article className="card">
      <h3>{title}</h3>
      {children}
    </article>
  );
}

<Card title="Frontend">
  <p>63 lessons</p>
  <a href="/courses/frontend">Start</a>
</Card>
```

`Card` does not need to know what is inside it. This is **composition**, and it keeps components flexible.

Split one when a part repeats, when it is hard to read, or when a part changes for its own reasons. Do not split because of length alone; ten tiny files can be harder to follow than one clear one.

Keep related files together, for example `Card.jsx` beside `Card.module.css`. Separate components that fetch data from those that only display it, and the second kind becomes easy to reuse and test.

## From picture to components

A page of events shows a search field, a filter by city, cards and a counter "3 saved". Ask for every piece of data: **who needs it?**

```
EventsPage            search, city, saved (shared by several below)
├─ Header             needs saved.length
├─ Filters            shows and changes search and city
└─ EventList          needs the filtered events and saved
   └─ EventCard       needs one event, and whether it is saved
```

`saved` is needed in the header and in the cards, so it lives in the closest component above both. Do not put it higher than necessary, or the entire app will be drawn again with each change.

## Props that say what they mean

```jsx
// hard to read: what does true mean?
<EventCard event={event} flag={true} mode2 />

// clear, and open for new ideas
<EventCard event={event} saved={isSaved} onToggleSave={toggle}
           footer={<BuyButton event={event} />} />
```

If a component collects more and more switches (`isSmall`, `isAdmin`, `hidePrice`, `showBorder`), it is trying to be four components. Pass parts in as `children`, or make two.

And wait before you generalise. Copying something once is cheaper than the wrong shared component.

## Try it

Take a screenshot of a page you like and draw the boxes. Write the tree with the state each one owns. Build it with invented data. Then a new wish arrives: "Show saved events on their own page as well." How much did you have to move? What does that say about where the state was?

? What does the children prop hold?
+ Whatever is placed between the component's tags
- A list of files
- The user's family
! It lets a component wrap any content.
? When is splitting a component a good idea?
+ When a part repeats or has its own job
- After every five lines
- Never
! Too many tiny pieces are also hard to follow.
? What is composition?
+ Building bigger components by combining smaller ones
- Copying code between files
- Writing CSS
! Card can hold anything you give it.

# State and Props
**Props** are inputs from a parent and cannot be changed by the child. **State** is a component's own memory. When state changes, React draws the component again.

```jsx
function LessonItem({ title, done, onToggle }) {
  return (
    <li>
      <label>
        <input type="checkbox" checked={done} onChange={onToggle} />
        {title}
      </label>
    </li>
  );
}

function LessonList({ titles }) {
  const [done, setDone] = useState([]);
  const toggle = (title) =>
    setDone((old) =>
      old.includes(title) ? old.filter((t) => t !== title) : [...old, title]
    );

  return (
    <>
      <p>{done.length} of {titles.length} done</p>
      <ul>
        {titles.map((t) => (
          <LessonItem key={t} title={t} done={done.includes(t)} onToggle={() => toggle(t)} />
        ))}
      </ul>
    </>
  );
}
```

Data flows **down** through props, and events go **up** through functions such as `onToggle`.

Never change state directly; create a new array or object. And do not store what you can work out: the count above comes from `done.length`, not from a second state.

## Finding the right state

A basket shows lines, a total, the number of items and a note about free delivery. How many `useState`? One:

```jsx
function Basket() {
  const [lines, setLines] = useState([]);

  const total = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  const count = lines.reduce((sum, l) => sum + l.qty, 0);
  const missing = Math.max(0, 20_000 - total);

  const setQty = (id, qty) =>
    setLines((old) =>
      qty === 0 ? old.filter((l) => l.id !== id) : old.map((l) => (l.id === id ? { ...l, qty } : l))
    );

  return (
    <section>
      <h2>Basket ({count})</h2>
      {lines.map((l) => <Line key={l.id} line={l} onQty={(q) => setQty(l.id, q)} />)}
      <p>Total ₦{total.toLocaleString()}</p>
      {missing > 0 && <p>₦{missing.toLocaleString()} more for free delivery</p>}
    </section>
  );
}
```

Everything else is calculated. If you kept `total` separately, you would have to remember it in every function that changes the lines, and one day someone would forget.

## Starting again with a clean state

You switch from customer 1 to customer 2, and the form still shows the text for customer 1. Give the component a `key`: `<CustomerForm key={customer.id} customer={customer} />`. A different key means a different component, with fresh state. No effect is needed.

## Try it

Build the basket with buttons for plus and minus. Then add a discount code. Which new state do you need, and what can be calculated? Finally, change a line directly (`line.qty++`) and watch what the screen does. Explain why.

? Can a component change its own props?
+ No, they belong to the parent
- Yes, at any time
- Only strings
! It can call a function the parent passed down.
? What happens when state changes?
+ React draws the component again
- The page reloads
- Nothing
! The screen then matches the new data.
? Why is the count not kept in its own state?
+ It can be worked out from the list
- Numbers cannot be state
- It would be too long
! Two copies of one fact can disagree.

# Conditional Rendering and Lists
Show different things depending on the data with ordinary JavaScript.

```jsx
function Results({ loading, error, courses }) {
  if (loading) return <p>Loading…</p>;
  if (error) return <p role="alert">Courses could not be loaded.</p>;
  if (courses.length === 0) return <p>No courses match your search.</p>;

  return (
    <ul>
      {courses.map((course) => (
        <li key={course.id}>
          {course.title}
          {course.isNew && <span className="badge">New</span>}
        </li>
      ))}
    </ul>
  );
}
```

* **Return early** for special cases.
* `a && b` shows something or nothing.
* `a ? b : c` chooses between two.

Watch out: `{count && <Badge />}` shows a **0** when count is zero. Write `{count > 0 && <Badge />}`.

Every item in a list needs a **key**, so that React can tell which is which when the list changes. Use a lasting value such as an ID. The position in the list causes trouble when items are added, removed or sorted: typed text may jump to the wrong row.

Always plan for four states: loading, error, empty and full. Most unfinished-looking apps are missing one.

## Seeing why keys matter

```jsx
function Demo() {
  const [items, setItems] = useState(["Rice", "Beans", "Yam"]);
  return (
    <>
      <button onClick={() => setItems((old) => old.slice(1))}>Remove the first</button>
      <ul>
        {items.map((item, i) => (
          <li key={i}>{item} <input placeholder="Note" /></li>
        ))}
      </ul>
    </>
  );
}
```

Type "a", "b" and "c" into the three fields and press the button. Rice has gone, yet Beans now has the note "a". React believed that row 0 was still row 0, and only its name had changed. Write `key={item}` and it is right: the note belongs to Beans.

If your data has no id, create one when the item is **made** (`crypto.randomUUID()`), and never while drawing.

## Keeping conditions readable

```jsx
const isFull = course.places === 0;
const canJoin = !isFull && user && !user.courses.includes(course.id);

return (
  <article>
    <h3>{course.title}</h3>
    {isFull && <p>This course is full</p>}
    {canJoin && <button>Join</button>}
  </article>
);
```

Give a condition a name before the `return`. Never nest one `? :` inside another. If several states exclude each other, return early, as in this lesson.

## Try it

Run the demo with `key={i}` and then with `key={item}`, and explain the difference to somebody. Then build a list with a filter that handles all of these: loading, error, no data at all, and nothing found **because of the filter**. How do the last two texts differ?

? Why do list items need a key?
+ So React can tell them apart when the list changes
- To encrypt them
- To put them in order
! Use a stable ID.
? What does {count && <Badge />} show when count is 0?
+ 0
- Nothing
- The badge
! Use count > 0 instead.
? Which state is often forgotten?
+ The empty list
- The full list
- The page title
! Tell people why there is nothing and what to do.

# React Hooks (useState, useEffect, useContext)
**Hooks** are functions that give components extra abilities. Their names start with `use`.

* **useState** remembers a value.
* **useEffect** connects to something outside React, such as a timer or the page title.
* **useContext** reads a value shared from above, without passing it through every level.

```jsx
const ThemeContext = createContext("light");

function App() {
  const [theme, setTheme] = useState("light");
  return (
    <ThemeContext.Provider value={theme}>
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Change theme
      </button>
      <Clock />
    </ThemeContext.Provider>
  );
}

function Clock() {
  const theme = useContext(ThemeContext);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return <p className={theme}>{now.toLocaleTimeString()}</p>;
}
```

The `[]` means "set up once". List any values the effect uses, and it runs again when they change. The returned function cleans up.

Two rules: call hooks only at the **top level** of a component, never inside an `if` or a loop, and only from components or your own hooks.

Before writing an effect, ask whether you need it. To calculate something from props or state, just calculate it.

## Writing your own hook

```jsx
import { useEffect, useState } from "react";

export function useStored(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch { /* storage is full or blocked */ }
  }, [key, value]);

  return [value, setValue];
}
```

Any component can now say `const [saved, setSaved] = useStored("saved-events", [])`. A hook shares **behaviour**, and not the value: two components that call it have two separate states. To share the value itself, use context or a store.

With server rendering, as in Next.js, there is no `localStorage` on the server. There you start with `initial` and read the storage in an effect.

## Effects that run in circles

```jsx
useEffect(() => { load(filter); }, [filter]);   // filter = { city } made anew each time
```

A new object is "different" on every drawing, so the effect never rests. Depend on simple values: `[city]`. Let the lint rule for hooks warn you, and do not silence it: it is nearly always right.

## Try it

Use `useStored` for a small list, reload the page and check that everything is still there. Then find an effect in your code that only calculates something, and remove it. Which bug could it have caused? Finally, write a hook `useOnline()` that says whether the browser has a connection.

? What is useContext for?
+ Reading shared data without passing it through every level
- Making network requests
- Styling a component
! A Provider higher up supplies the value.
? Where may you call a hook?
+ At the top level of a component
- Inside an if statement
- Inside a loop
! React depends on the same order each time.
? Why does the clock's effect return a function?
+ To stop the timer when the component goes away
- To show the time
- To start a second timer
! Without it, the timer would keep running.

# Handling Forms in React
In a **controlled** input, React state holds the value:

```jsx
function SignupForm({ onSignup }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!email.includes("@")) return setError("Enter an email such as ada@example.com");
    setError("");
    setSending(true);
    try {
      await onSignup(email);
    } catch {
      setError("That didn't send. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="email">Email</label>
      <input
        id="email" type="email" value={email}
        onChange={(e) => setEmail(e.target.value)}
        aria-invalid={error !== ""} aria-describedby="email-error"
      />
      <p id="email-error" role="alert">{error}</p>
      <button disabled={sending}>{sending ? "Sending…" : "Sign up"}</button>
    </form>
  );
}
```

An **uncontrolled** input keeps its own value, and you read it when the form is sent with `new FormData(form)`. For simple forms this is less code.

Listen for `onSubmit` on the form, not `onClick` on the button, so that pressing Enter works too.

Checks in the browser are a help to people, not security. The **server must check everything again**. For large forms, React Hook Form with Zod saves effort.

## Less code for ordinary forms

```jsx
import { useActionState } from "react";

async function subscribe(previous, formData) {
  const email = String(formData.get("email")).trim();
  if (!/^\S+@\S+\.\S+$/.test(email)) return { email, error: "Enter an email such as ada@example.com" };
  try {
    await api("/subscribe", { method: "POST", body: JSON.stringify({ email }) });
    return { email: "", done: true };
  } catch {
    return { email, error: "That didn't send. Please try again." };
  }
}

export function Subscribe() {
  const [state, action, pending] = useActionState(subscribe, { email: "" });
  if (state.done) return <p role="status">Thank you. Please check your inbox.</p>;
  return (
    <form action={action} noValidate>
      <label htmlFor="email">Email</label>
      <input id="email" name="email" type="email" autoComplete="email" defaultValue={state.email}
             aria-invalid={Boolean(state.error)} aria-describedby="email-error" />
      <p id="email-error" role="alert">{state.error}</p>
      <button disabled={pending}>{pending ? "Sending…" : "Subscribe"}</button>
    </form>
  );
}
```

This is React 19. The browser keeps the value while typing, `pending` is supplied for you, and the address is returned after an error, so that nobody has to type it again.

Keep the controlled version for fields that must react **while** someone types: a search, a live total or a password meter.

## When to complain

Not at the first letter. Check when a person leaves the field or sends the form. Once an error is visible, check at each change, so that it disappears as soon as it is repaired. After sending, move the focus to the first field with an error.

## Try it

Build the form and test: empty, wrong, right, a server error and two quick clicks. Then listen to it with a screen reader: is the error announced? Add a second field and decide for each whether it needs to be controlled. Why?

? What is a controlled input?
+ One whose value is kept in React state
- One with a password
- One that is disabled
! value and onChange work together.
? Why use onSubmit on the form rather than onClick on the button?
+ Pressing Enter also works
- onClick does not exist
- It hides the button
! The form handles every way of sending.
? Is checking in the browser enough for security?
+ No, the server must check too
- Yes
- Yes, with TypeScript
! Anyone can send requests without using your form.

# React Router for Navigation
React by itself shows one page. **React Router** links addresses to components, so moving about does not reload everything.

```jsx
import { BrowserRouter, Routes, Route, NavLink, useParams } from "react-router";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/courses">Courses</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:id" element={<Course />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

function Course() {
  const { id } = useParams();
  return <h1>Course: {id}</h1>;
}
```

(In version 6 the package is called `react-router-dom`.)

Use `Link` or `NavLink` instead of `<a>` inside the app, because `<a>` reloads the page. `NavLink` also marks the current page. To move from code, use `const navigate = useNavigate()`.

Keep filters and searches in the address with `useSearchParams`, so people can share and bookmark them.

After publishing, reloading `/courses/12` may give a 404, because the server has no such file. Set the host to send every address to `index.html`.

If you use Next.js, you do not need this. It has its own router based on folders.

## Filters that can be shared

```jsx
import { useSearchParams } from "react-router";

export function Courses({ all }) {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "";
  const level = params.get("level") ?? "all";

  const set = (name, value) =>
    setParams((old) => {
      const next = new URLSearchParams(old);
      if (value && value !== "all") next.set(name, value);
      else next.delete(name);
      return next;
    }, { replace: true });

  const shown = all.filter(
    (c) => (level === "all" || c.level === level) && c.title.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <>
      <input aria-label="Search courses" value={q} onChange={(e) => set("q", e.target.value)} />
      <select aria-label="Level" value={level} onChange={(e) => set("level", e.target.value)}>
        <option value="all">All levels</option>
        <option value="beginner">Beginner</option>
      </select>
      <ul>{shown.map((c) => <li key={c.id}>{c.title}</li>)}</ul>
    </>
  );
}
```

The address **is** the state. Reload, Back and a link sent to a friend all work, without any further code. `replace: true` keeps each letter from becoming a step in the browser's history.

## What a page change must do

A normal link gives you several things for free, and a client-side router does not: move to the top, change the title and tell a screen reader that there is a new page. Use `<ScrollRestoration />` (with `createBrowserRouter`), set `<title>` in each page, which React 19 allows anywhere, and move the focus to the new heading.

## Try it

Build three pages and a "not found" page. Put a filter in the address and send the link to your phone. Then use only the keyboard and a screen reader to change pages. Do you notice that something has happened? Repair it if not.

? What does :id mean in /courses/:id?
+ A part of the address that can change
- A fixed word
- A comment
! Read it with useParams.
? Why use Link instead of a normal a tag inside the app?
+ It moves without reloading the page
- It is bigger
- a tags do not work in React
! State is kept and it feels quicker.
? What does path="*" match?
+ Any address with no other match
- Only the home page
- Every page at once
! It is used for a "not found" page.

# Working with Third-Party Libraries
A library can save weeks, or add a problem you must live with for years. Think before you install one.

```bash
npm install date-fns
```

```jsx
import { formatDistanceToNow } from "date-fns";

<time dateTime={post.date}>{formatDistanceToNow(new Date(post.date))} ago</time>
```

Questions to ask first:

* **Do I need it?** The browser can already format dates and money: `new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN" }).format(2500)`.
* **Is it looked after?** Check the last release, open issues and downloads.
* **How big is it?** Look it up on bundlephobia.com.
* **Is it accessible?** Try its menus and dialogs with the keyboard.
* **Does the licence** allow your use?

Useful and common: React Router, TanStack Query (server data), React Hook Form (forms), Radix UI (accessible parts), Recharts (charts).

Every package is code from a stranger running in your app. Check the spelling of names, since fake ones copy popular names. Commit `package-lock.json`, run `npm audit` and update regularly in small steps.

Wrap a library you use in many places in your own component. If you replace it one day, you change one file.

## A trial of one hour

You need a date picker. Before you decide, compare your two favourites in a small, empty project:

```
                              Library A        Library B      <input type="date">
Added to the page (gzipped)   48 KB            14 KB          0
Works with the keyboard       partly           yes            yes
On a phone                    small targets    good           the system's own
Last release                  2 years ago      last month     -
Can look like our design      with effort      yes            hardly
Selecting a range             yes              yes            no
```

(An invented example.) For one date of birth, the browser's own field wins. For a hotel booking with a range, B does. Without the table, you would probably have taken A, because it came first in the search.

## A wall around it

```jsx
// src/ui/DatePicker.jsx: the ONLY file that imports the library
import { Picker } from "library-b";

export function DatePicker({ value, onChange, label }) {
  return <Picker selected={value} onSelect={onChange} aria-label={label} weekStartsOn={1} />;
}
```

The rest of the app knows only `DatePicker`. If you change the library, you change one file, and the small settings that your team has agreed on stand in one place.

## Try it

Look at the `package.json` of a project and write one line about each library: what for, how large, and last updated when? Choose the least useful one and remove it. How much smaller did the build become? Then make a table like the one above for something you need next.

? What should you ask first about a library?
+ Whether you need it at all
- What its logo looks like
- Who else likes it
! The browser may already do the job.
? Why check a package's spelling before installing?
+ Fake packages copy popular names
- npm is slow with long names
- Names must be capitals
! They may contain harmful code.
? Why wrap a library in your own component?
+ So replacing it means changing one place
- To hide it from users
- To make it bigger
! The rest of your code depends only on the wrapper.

# TypeScript for React
**TypeScript** is JavaScript with types. You say what shape your data has, and the editor tells you about mistakes before the browser does. Most new React projects use it.

```tsx
type Event = {
  id: string;
  title: string;
  price: number | null;   // null means free
};

type Props = { event: Event; onSave: (id: string) => void };

export function EventCard({ event, onSave }: Props) {
  return (
    <article>
      <h3>{event.title}</h3>
      <p>{event.price === null ? "Free" : `₦${event.price}`}</p>
      <button onClick={() => onSave(event.id)}>Save</button>
    </article>
  );
}
```

If you write `event.titel`, or forget that `price` can be `null`, you get a red line straight away.

You rarely need types everywhere. Describe props, API data and shared functions; TypeScript works out the rest. Avoid `any`, which switches checking off.

Types disappear when the code is built. They do not check what an API really sends, so validate outside data with a library such as Zod.

TypeScript 7 came out in July 2026 with a much faster compiler, and strict checking is now on unless you turn it off.

## Types that rule out nonsense

```tsx
type Load<T> =
  | { status: "loading" }
  | { status: "failed"; message: string }
  | { status: "ready"; data: T };

type Course = { id: string; title: string; price: number | null };

export function Courses({ state }: { state: Load<Course[]> }) {
  switch (state.status) {
    case "loading": return <p>Loading…</p>;
    case "failed":  return <p role="alert">{state.message}</p>;
    case "ready":   return <ul>{state.data.map((c) => <li key={c.id}>{c.title}</li>)}</ul>;
  }
}
```

`state.data` exists only in the "ready" case. Use it elsewhere, and the editor stops you. "Loading and failed at the same time" cannot even be written down.

## Everyday patterns

```tsx
import type { ComponentProps } from "react";

type ButtonProps = ComponentProps<"button"> & { kind?: "main" | "quiet" };

export function Button({ kind = "main", className = "", ...rest }: ButtonProps) {
  return <button type="button" className={`btn btn-${kind} ${className}`} {...rest} />;
}
```

Your button accepts everything a real one does, such as `disabled`, `onClick` and `aria-label`, plus your own `kind`. If someone writes `kind="mian"`, there is a red line.

When a message is long, read its **last** line first. That is where the actual mismatch usually stands. And if you want to write `as Something`, stop for a moment: you are telling the compiler to believe you. Be sure that you are right.

## Try it

Convert one component with props and one API call. Give the call the `Load` type. Then rename a field in `Course` and follow the errors to every place that uses it. How long would that search have taken without types? Did any error point to a real bug?

? What does TypeScript add to JavaScript?
+ Types that catch mistakes before the code runs
- A new browser
- Faster internet
! The browser still runs ordinary JavaScript.
? What does `price: number | null` mean?
+ It is a number or it is null
- It is always zero
- It is text
! TypeScript then makes you handle both.
? Do types check the data an API sends while the site is running?
+ No, validate it yourself
- Yes, always
- Only on Fridays
! Types are removed when the code is built.

# Tailwind CSS
**Tailwind CSS** gives you small classes that each do one thing. You style in the markup instead of in a separate file.

```html
<button class="rounded-lg bg-indigo-700 px-5 py-3 font-semibold
               text-white hover:bg-indigo-800 focus-visible:outline-2
               md:text-lg">
  Save event
</button>
```

`md:` applies from medium screens upwards, `hover:` when the pointer is over it. Only the classes you use end up in the final file.

Since version 4 you set it up in CSS:

```css
@import "tailwindcss";

@theme {
  --color-brand: #3b2fd6;
}
```

That creates classes such as `bg-brand` and `text-brand`.

People like it because names are decided for you and styles never leak between pages. The cost is long class lists. When you repeat one, make a component, not a new class.

Tailwind does not replace CSS knowledge. `flex`, `grid` and `gap-4` are the CSS you already learned, with shorter names. If you do not understand the property, the class will not help.

## A card, step by step

```html
<article class="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-5
                sm:flex-row sm:items-center
                dark:border-zinc-700 dark:bg-zinc-900">
  <img src="/fair.webp" alt="" width="96" height="96" class="size-24 rounded-lg object-cover" />
  <div class="min-w-0 flex-1">
    <h3 class="truncate text-lg font-semibold">Lagos Tech Fair</h3>
    <p class="text-sm text-zinc-600 dark:text-zinc-400">Saturday, 10 a.m.</p>
  </div>
</article>
```

Read it in groups: layout, space, colour, and then what changes from `sm` upwards and in dark mode. The Prettier plug-in for Tailwind puts the classes in the same order in every file.

## Classes that depend on data

```jsx
// broken: Tailwind never sees a complete class name
<span className={`bg-${colour}-600`} />

// works
const colours = { ok: "bg-green-700", late: "bg-amber-700", failed: "bg-red-700" };
<span className={colours[status]} />
```

Tailwind searches your files for complete names. A name you glue together while the page is running does not exist in the CSS, and nothing warns you.

If you need an exact value once, `w-[37rem]` is allowed. If you need it three times, it belongs in `@theme`.

## Try it

Build the card and compare it with a version in ordinary CSS. Which was quicker to write, and which will be easier to read in three months? Resize the window, switch to dark mode and use the keyboard: is the focus visible? Then make a button component with three kinds, using a table like the one above.

? What is a utility class?
+ A class that does one small styling job
- A class for administrators
- A JavaScript function
! `px-5` sets left and right padding, and nothing else.
? What does `md:text-lg` do?
+ Uses larger text from medium screens upwards
- Makes text medium weight
- Hides text on phones
! The prefix sets when the class applies.
? You repeat the same long class list on ten buttons. What should you do?
+ Make a Button component
- Copy it an eleventh time
- Stop using buttons
! Then you change it in one place.

# Testing with Vitest and Playwright
Tests let you change code without fear. Two kinds give the most value on the frontend.

**Unit tests** check one function. Vitest runs them in milliseconds:

```js
import { expect, test } from "vitest";
import { formatPrice } from "./price";

test("free events say Free", () => {
  expect(formatPrice(0)).toBe("Free");
});
```

**Browser tests** use the site as a person would. Playwright controls real browsers:

```js
import { expect, test } from "@playwright/test";

test("a visitor can save an event", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Save Lagos Tech Fair" }).click();
  await page.getByRole("link", { name: "Saved" }).click();
  await expect(page.getByText("Lagos Tech Fair")).toBeVisible();
});
```

`getByRole` finds things by what they are and what they are called, as a screen reader does. If the test cannot find your button, some of your users cannot either.

Test what matters: signing in, searching, paying. Do not test that React works. When you fix a bug, write the test first and see it fail.

## Testing a component as a person uses it

```jsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { Signup } from "./Signup";

test("explains a wrong email and sends a right one", async () => {
  const user = userEvent.setup();
  const onSignup = vi.fn().mockResolvedValue();
  render(<Signup onSignup={onSignup} />);

  await user.type(screen.getByLabelText("Email"), "ada");
  await user.click(screen.getByRole("button", { name: "Sign up" }));
  expect(screen.getByRole("alert")).toHaveTextContent("Enter an email");
  expect(onSignup).not.toHaveBeenCalled();

  await user.type(screen.getByLabelText("Email"), "@example.com");
  await user.click(screen.getByRole("button", { name: "Sign up" }));
  expect(onSignup).toHaveBeenCalledWith("ada@example.com");
});
```

The test knows nothing about state or class names. You can rewrite the component from the ground up, and if it still works for people, the test stays green.

## Waiting properly in Playwright

```js
await page.waitForTimeout(3000);                                   // a guess: slow and unreliable
await expect(page.getByRole("status")).toHaveText("Saved");        // waits for the event
```

`expect` tries again until it is true or the time is up. You can also catch many accessibility faults with `@axe-core/playwright` in the same test, and check several browsers by adding them to the configuration.

## Try it

Write a test for a form, for a wrong and for a right entry. Then break the component in three ways and see which the test notices. Next, write one Playwright test for the most important journey on a site of yours and run it at the size of a phone. Did it find anything you had not known?

? What does Playwright test?
+ The site in a real browser, as a visitor uses it
- Only CSS colours
- The speed of your keyboard
! It clicks, types and checks what appears.
? Why prefer `getByRole` over a CSS class?
+ It matches what users see and survives style changes
- It is longer
- Classes are not allowed in tests
! It also reveals buttons with no proper name.
? You fix a bug. What should you write first?
+ A test that fails because of the bug
- A new feature
- A comment saying sorry
! It proves the fix works and stops the bug coming back.

# Next.js and Server Components
**Next.js** is a framework built on React. It gives you routing, server rendering and image handling without assembling them yourself. This website runs on it.

Files decide the addresses:

```
app/page.jsx               ->  /
app/courses/page.jsx       ->  /courses
app/courses/[id]/page.jsx  ->  /courses/anything
```

Components run on the **server** by default. They can read data directly and send no JavaScript to the visitor:

```jsx
export default async function Courses() {
  const courses = await getCourses();
  return courses.map((c) => <CourseCard key={c.id} course={c} />);
}
```

When you need a click, a form or `useState`, put `"use client"` at the top of that file. Keep those files small, at the edges of the page, so phones download less.

Pages can be built in advance (**static**), or made for each request (**dynamic**). A course page is the same for everyone, so static is right. A basket is not.

Learn React first. Next.js makes much more sense once state, props and effects feel normal.

## Deciding for each part

A course page has a title, a description, a list of lessons and a "Mark as done" button:

```jsx
// app/courses/[id]/page.jsx  (runs on the server)
import { notFound } from "next/navigation";
import { DoneButton } from "./DoneButton";
import { getCourse, getCourses } from "@/lib/courses";

export async function generateStaticParams() {
  return (await getCourses()).map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }) {
  const course = await getCourse((await params).id);
  return { title: course?.title ?? "Course not found" };
}

export default async function Page({ params }) {
  const course = await getCourse((await params).id);
  if (!course) notFound();
  return (
    <main>
      <h1>{course.title}</h1>
      <p>{course.summary}</p>
      <DoneButton courseId={course.id} />
    </main>
  );
}
```

```jsx
// app/courses/[id]/DoneButton.jsx  (runs in the browser as well)
"use client";
import { useState } from "react";

export function DoneButton({ courseId }) {
  const [done, setDone] = useState(false);
  return <button onClick={() => setDone(!done)} data-course={courseId}>{done ? "Done ✓" : "Mark as done"}</button>;
}
```

Only the button is sent as JavaScript. `generateStaticParams` builds each course page in advance. (`params` is a promise in recent versions, hence the `await`.)

## A mistake with secrets

Whatever a server component passes to a client component as a prop travels to the browser. If you pass the complete `user` object, its phone number is in the page's source, even if nobody shows it. Pass only the fields you need.

## Try it

Build the two files with invented data and look at the source of the page in the browser: is the title there without JavaScript? Move `"use client"` to the top of `page.jsx` and read the error. Then ask for a course that does not exist. Do you get a proper 404?

? Where do components run by default in the Next.js App Router?
+ On the server
- In the visitor's browser only
- In the database
! Add `"use client"` for parts that need interaction.
? Which component needs `"use client"`?
+ A search box that uses `useState`
- A paragraph of text
- A footer with links
! State and click handlers run in the browser.
? Which page is best built in advance?
+ A course description that is the same for everyone
- A shopping basket
- A bank balance
! Static pages are fast because the work is already done.

# Coding with AI Assistants
Tools such as GitHub Copilot, Cursor and Claude Code can complete lines, explain errors and change several files at once. Many teams now expect you to use one well.

A good way to work:

* **Explain the goal and the limits.** "Add a filter by city. Use the existing `Select`. No new packages."
* **Keep steps small.** Commit before each one, so you can go back
* **Read every line.** If you cannot explain it, do not merge it
* **Run it.** Test the empty case, the slow network, the keyboard

Watch for packages that do not exist, old ways of doing things, missing accessibility, and secret keys placed in browser code.

Never paste passwords or customers' data into a tool your employer has not approved.

While you are learning, try first and ask afterwards. "Explain why this fails" teaches you more than "fix it". In an interview, or when the tool is wrong at midnight, what you understand is what counts.

## A task, described well

```
Goal       A "Save" button on each event card. Saved events stay after a reload.
Files      src/EventCard.jsx, src/useStored.js (exists, please use it)
Limits     No new packages. Plain CSS in EventCard.css.
Must work  with the keyboard; announce "Saved" to screen readers
Check      npm test and npm run lint both pass
First      Tell me your plan in five lines. Don't write code yet.
```

The last line is worth the most. A wrong plan costs you ten seconds to correct. Two hundred wrong lines cost an hour.

## Reviewing the result

Look for these, because they are typical:

* `<div onClick>` in place of a button
* an effect that copies props into state
* `key={index}`
* a new helper that already exists in the project
* tests that repeat the code instead of checking a behaviour
* a package you have never heard of: look at its page, its age and its downloads first

If it goes in circles, stop. Go back to the last commit, describe the task again with what you have learned, or solve the difficult part yourself.

Text on web pages, in issues and in documentation can contain hidden instructions for assistants. Be careful about which commands you allow it to run without asking.

## Try it

Give an assistant the same small task twice: once in a single sentence and once in the form above. Compare the changes, line by line. Which did you have to correct less? Then choose one function from the result and explain it aloud, without looking anything up. If you cannot, ask until you can, or write it again yourself.

? What should you do before asking an assistant for a large change?
+ Commit your work so you can go back
- Delete your tests
- Turn off Git
! Small, saved steps are easy to undo.
? The assistant suggests a package you have never heard of. What do you do?
+ Check that it exists and is trustworthy
- Install it at once
- Rename it
! Assistants sometimes invent names, and attackers register them.
? Which request helps you learn most?
+ "Explain why this fails"
- "Fix everything"
- "Write my whole project"
! Understanding is what stays with you.

# Web Performance Metrics
Slow sites lose people, above all on low-cost phones and weak networks. To improve speed, measure it.

* **TTFB** (time to first byte): how quickly the server starts to answer.
* **FCP** (first contentful paint): when the first text or image appears.
* **LCP** (largest contentful paint): when the main content appears.
* **INP** (interaction to next paint): how quickly the page reacts to taps and keys.
* **CLS** (cumulative layout shift): how much things jump about.
* **TBT** (total blocking time): how long scripts block the page in a lab test.

Two sources of numbers:

* **Lab**: a test on your machine, such as Lighthouse. Repeatable, good for finding causes.
* **Field**: real visitors with their own phones and networks. This is the truth.

The two often disagree. If the lab looks good and the field does not, your users have slower devices than you.

Look at the **75th percentile**, not the average: three out of four visits are at least this good.

```js
import { onLCP, onINP, onCLS } from "web-vitals";
onLCP(console.log);
onINP(console.log);
onCLS(console.log);
```

Set a **budget**, such as less than 170 KB of JavaScript, and check it on every change. In the Network tab, choose a slow connection to feel what others feel.

## A budget with consequences

```
What               Limit         Today    
JavaScript         170 KB        212 KB   too much
Main image         120 KB         84 KB   fine
LCP, 75th pct      2.5 s         3.1 s    too slow
INP, 75th pct      200 ms        140 ms   fine
```

(Invented figures.) A limit is useful only if something happens when you pass it. Let the build fail, or agree that whoever adds something takes something else away.

## Collecting your own field data

```js
import { onCLS, onINP, onLCP } from "web-vitals";

function send({ name, value, id }) {
  const body = JSON.stringify({
    name, id, value: Math.round(name === "CLS" ? value * 1000 : value),
    page: location.pathname,
    connection: navigator.connection?.effectiveType ?? "unknown",
  });
  navigator.sendBeacon("/api/vitals", body);
}
onCLS(send); onINP(send); onLCP(send);
```

`sendBeacon` works even while the page is closing. Then compare by page and by connection. It is common to find that everything is fine on average, while the product page on a slow connection takes seven seconds, and that is the page where people buy.

## Try it

Measure three pages of a site in the lab, five times each, and take the middle value. Look the same site up in PageSpeed Insights for data from real visitors. Where do they differ? Then set a budget with three limits for a project, and write down what will happen when one is passed.

? What does LCP measure?
+ When the main content appears
- How often the page moves
- The size of the server
! It is about how fast the page feels loaded.
? What is field data?
+ Measurements from real visitors
- A test on your laptop
- Notes from a meeting
! It shows what people really experience.
? Lab results are good but field results are poor. What is a likely reason?
+ Visitors have slower phones and networks
- The lab is broken
- Too few colours
! Test with a slowed-down connection and processor.

# Web Vitals and Lighthouse Audits
Google's **Core Web Vitals** are three measures of how a page feels. Good values, for at least 75 percent of visits:

* **LCP**, loading: 2.5 seconds or less
* **INP**, response: 200 milliseconds or less
* **CLS**, stability: 0.1 or less

They play a part in search results, but the better reason is that people stay.

**Lighthouse** tests a page and scores performance, accessibility, best practices and SEO. In Chrome, open developer tools, choose Lighthouse, then Mobile. Use a private window, because extensions affect the result. Scores vary, so run it a few times. PageSpeed Insights does the same online and adds real-user data.

What to do about each:

* **Slow LCP**: shrink the main image, load it early, speed up the server, cut scripts that block the page.
* **Slow INP**: less JavaScript, split long tasks, do not do heavy work on each key press.
* **High CLS**: set sizes for images, keep space for adverts and banners, never insert content above what someone is reading.

Start with the largest saving in the list, change one thing, measure again.

A score of 100 is not the goal. Automatic accessibility tests find only some problems, so a perfect score does not prove that everyone can use the page. Try it with only a keyboard.

## Repairing an LCP of 4.2 seconds

Open the **Performance** panel, record a reload and click on LCP. It is divided into four parts:

```
Waiting for the first byte      0.6 s
Until the image starts to load  2.1 s   <- the largest part
Loading the image               1.2 s
Until it is drawn               0.3 s
```

Most people begin to compress the picture. But the largest part is the **delay before it starts**. The reason: it is a background image in the CSS, so the browser finds it only after downloading the style sheet. Put it in the HTML:

```html
<img src="/hero-800.webp" srcset="/hero-400.webp 400w, /hero-800.webp 800w"
     sizes="100vw" width="800" height="450" fetchpriority="high"
     alt="Students at an evening class" />
```

Now it starts right away. Then make it smaller, and measure again.

## Finding what jumps, and what is slow to react

For **CLS**, the same panel marks each shift and names the element. The usual suspects are pictures without sizes, a font that is wider than its replacement and a cookie notice that pushes everything down. Lay the notice **over** the page.

For **INP**, find the interaction with the longest bar. Show the reaction first ("Added") and do the rest afterwards.

## Try it

Run Lighthouse on a page of yours three times in a private window. Choose the worst of the three vitals, find its cause in the Performance panel and write down your guess **before** you change anything. Repair it and measure again. Were you right? What would you have wasted time on without measuring?

? What is a good LCP?
+ 2.5 seconds or less
- 10 seconds or less
- 5 seconds or less
! It should be reached for 75 percent of visits.
? Text jumps when an advert loads. Which measure suffers?
+ CLS
- LCP
- TTFB
! Keep space for the advert in advance.
? Does an accessibility score of 100 prove a page is accessible?
+ No, automatic tests find only some problems
- Yes
- Yes, on mobile
! Test with a keyboard and a screen reader as well.

# Image and Asset Optimization
Images are usually the heaviest part of a page. Three questions fix most of it.

**Is it the right size?** A 4000-pixel photo shown at 400 wastes nearly all of its data. Offer several sizes and let the browser choose:

```html
<img
  src="class-800.webp"
  srcset="class-400.webp 400w, class-800.webp 800w, class-1600.webp 1600w"
  sizes="(max-width: 600px) 100vw, 50vw"
  width="1600" height="1067"
  alt="Students working in pairs at laptops"
/>
```

**Is it the right format?** WebP or **AVIF** for photos, **SVG** for logos and icons.

**Is it needed at all?** The quickest image is the one you leave out.

Always set `width` and `height`. The browser then keeps space, and the page does not jump. In Next.js, the `Image` component does most of this for you.

Other files:

* **Fonts**: WOFF2 only, one or two weights, and `font-display: swap`, so text shows at once.
* **Video**: no autoplay with sound, `preload="none"`, and a poster picture. A muted video is far smaller than a GIF.
* **Icons**: import single ones, not the whole set.

To compress by hand, use squoosh.app; for many files, a tool such as `sharp`. Set long cache times for files with a hash in their names.

## One script for all pictures

```js
// scripts/images.mjs:  node scripts/images.mjs
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const from = "photos", to = "public/images", widths = [400, 800, 1600];
await mkdir(to, { recursive: true });

for (const file of await readdir(from)) {
  if (!/\.(jpe?g|png)$/i.test(file)) continue;
  const name = path.parse(file).name;
  const { width } = await sharp(path.join(from, file)).metadata();
  for (const w of widths.filter((w) => w <= width)) {
    const out = path.join(to, `${name}-${w}.webp`);
    const { size } = await sharp(path.join(from, file))
      .rotate()                       // respects how the phone was held
      .resize({ width: w })
      .webp({ quality: 78 })
      .toFile(out);
    console.log(out, Math.round(size / 1024), "KB");
  }
}
```

The originals stay untouched, no picture is enlarged, and the location saved by the phone is removed, because sharp does not copy it unless you ask.

## The right `sizes`

`sizes` tells the browser how wide the picture **will be**, before it knows the CSS. If you write `100vw` and the picture takes up a third of the page, it loads a file that is far too large. Check it: in the console, compare `img.currentSrc` with `img.clientWidth * devicePixelRatio`.

## Try it

Put ten photos from your phone through the script. How large were they all together, before and after? Look at 400, 800 and 1,600 beside each other: at which size can you no longer see a difference on your phone? Then check `currentSrc` on one of your pages, at three window widths.

? What does srcset do?
+ Lets the browser choose a suitable image size
- Adds a caption
- Sets the background
! Phones then download smaller files.
? Which format suits a logo?
+ SVG
- JPEG
- MP4
! It stays sharp and is usually tiny.
? Why set width and height on images?
+ Space is kept, so the page does not jump
- To stretch them
- It is needed for alt text
! It improves CLS.

# Code Splitting and Lazy Loading
By default, a bundler may put your whole app in one JavaScript file. A visitor to the home page then downloads the admin screens too. **Code splitting** divides it into pieces, loaded when needed.

```jsx
import { lazy, Suspense } from "react";

const Reports = lazy(() => import("./Reports"));

<Suspense fallback={<p>Loading reports…</p>}>
  <Reports />
</Suspense>
```

The most useful place to split is by **page**. Next.js does that for you, and for heavy parts it has `next/dynamic`.

You can also load a library at the moment of use:

```js
button.addEventListener("click", async () => {
  const { exportToExcel } = await import("./export.js");
  exportToExcel(data);
});
```

Good candidates: charts, editors, maps, and dialogs few people open. Poor ones: small components and anything visible at first, because a split adds an extra request and a wait.

Images and frames have it built in:

```html
<img src="photo.webp" loading="lazy" width="800" height="533" alt="Students at work" />
```

Do **not** use it on the main image at the top; that delays your LCP. There, use `fetchpriority="high"`.

Give placeholders the same size as the real thing, or the page will jump. To find what to split, open the **Coverage** tool in Chrome, which shows how much of your code went unused.

## Finding what nobody needs at first

Open **Coverage** in Chrome (Ctrl + Shift + P, "Show Coverage"), reload and look at the red share. Suppose it says:

```
vendor.js   412 KB   78% unused
```

Look inside with a bundle analyser. The largest rectangle is an editor that is used only on the admin page. Load it there:

```jsx
import { lazy, Suspense, useState } from "react";
const Editor = lazy(() => import("./Editor"));

export function Notes({ text }) {
  const [editing, setEditing] = useState(false);
  if (!editing) {
    return (
      <>
        <p>{text}</p>
        <button onClick={() => setEditing(true)} onPointerEnter={() => import("./Editor")}>Edit</button>
      </>
    );
  }
  return (
    <Suspense fallback={<div className="editor-placeholder">Opening the editor…</div>}>
      <Editor initial={text} />
    </Suspense>
  );
}
```

When the pointer touches the button, loading starts, and by the time of the click it has often finished.

## When a piece is missing

You publish a new version while someone still has the old page open. They click "Edit", and the old file no longer exists. Catch it with an error boundary that offers to reload the page. Hosts that keep old files for a while avoid the problem.

## Try it

Measure the JavaScript of a page before and after you split off one heavy part. Then use a slow connection and click quickly: is the placeholder calm, or does the page jump? Block the split file in the Network tab and click again. What does the visitor see?

? What is the benefit of code splitting?
+ Visitors download only what they need
- The code becomes secret
- It removes bugs
! The first page appears sooner.
? Which image should not be lazy-loaded?
+ The main image at the top of the page
- A photo far down the page
- A picture in the footer
! It would delay the largest content.
? What is usually the best place to split?
+ By page
- Every button
- Every line
! People rarely visit every page.

# Minification and Bundling
Browsers do not need your spaces, comments or long variable names. **Minification** removes them:

```js
// before
function addTax(price, rate) {
  // price including tax
  return price * (1 + rate);
}
// after
function addTax(n,t){return n*(1+t)}
```

**Bundling** joins many files into a few, so there are fewer requests. It also turns newer syntax and JSX into code that browsers understand.

**Tree shaking** leaves out code you never use. It works with `import` and `export`, so import only what you need:

```js
import { debounce } from "lodash-es";   // good
import _ from "lodash";                 // the whole library
```

**Compression** happens on the server: **Brotli** or gzip makes text files about 70 to 80 percent smaller. Minify and compress; they help each other.

Bundlers add a **hash** to names, such as `app.4f9a2c.js`. When the content changes, the name does too, so files can be cached for a year without anyone getting an old version.

Today's tools do all of this with one command:

```bash
npm run build
```

Vite, webpack, esbuild and Turbopack are the main ones. **Source maps** link the small code back to yours for debugging.

To see what is large, use a **bundle analyser**, for example `npx vite-bundle-visualizer`. One forgotten library is often a third of the total.

## Looking inside the result

```bash
npm run build
ls -lhS dist/assets | head
npx vite-bundle-visualizer
```

You find `index-4f9a2c.js` with 640 KB. The picture shows three large rectangles: a chart library (210 KB), all the icons of a set (180 KB) and a date library with every language (95 KB). Your own code is a thin strip at the side. That is typical. Shortening your own functions would save nothing worth having.

So import single icons, load the chart when it is needed, and replace the dates with `Intl`. Perhaps 190 KB are left.

## When tree shaking does not work

```js
import { debounce } from "lodash";           // CommonJS: the whole library may arrive
import debounce from "lodash/debounce.js";   // only this one
import * as Icons from "some-icons";
const Icon = Icons[name];                    // everything stays: any could be asked for
```

A bundler removes only what it can **prove** to be unused. In the last line, it cannot know which name will come. Use a small table with the icons you really have.

Keep source maps for yourself: upload them to your error service instead of publishing them, if you do not want your source to be read. But do not mistake minified code for a secret. Anyone can make it readable again.

## Try it

Build a project and note the size of its three largest files, normal and compressed (`gzip -c file | wc -c`). Find the largest library and reduce it in one of the ways above. How many kilobytes did it save, and how long does that take on a connection of 2 megabits per second?

? What does minification remove?
+ Spaces, comments and long names
- Features
- Images
! The code still does the same thing.
? What is tree shaking?
+ Leaving out code that is never used
- Sorting files by name
- Deleting old branches in Git
! It depends on import and export.
? Why do built files have a hash in their names?
+ So browsers fetch a new version when it changes
- To hide them
- To sort them by date
! Unchanged files can stay in the cache for a long time.

# Deployment with Vercel and Netlify
**Vercel** and **Netlify** build your site from Git and put it online around the world.

* Push your project to GitHub.
* In Vercel or Netlify, choose **Add new project** and pick the repository.
* Check the build command (`npm run build`) and the output folder (`dist` for Vite; Next.js is recognised).
* Add **environment variables**.
* Deploy.

After that, each push to `main` updates the live site, and every pull request gets its own **preview** address. Send that to a client or colleague before merging.

Before the first push, test it at home:

```bash
npm run build
npm run preview
```

Common problems:

* **Works here, fails there**: capital letters. `Header.jsx` and `header.jsx` are the same on Windows and most Macs but not on Linux.
* **404 when reloading a page** in a single-page app. On Netlify add a `_redirects` file with `/* /index.html 200`.
* **Variables are missing**: add them in the dashboard, then deploy again.

Names starting with `VITE_` or `NEXT_PUBLIC_` go into the browser code, where **anyone can read them**. Never use them for secrets.

If a release is bad, go back to the previous deployment in one click, then fix it calmly. Read the limits of the free plan; Vercel's, for example, is for non-commercial use.

## The checklist before the first real visitors

```
[ ] npm run build works on a fresh clone, with no .env from my laptop
[ ] every address opens after a reload, not only by clicking
[ ] a wrong address shows my own 404 page
[ ] the variables are set for Production AND Preview
[ ] Preview uses a test database, never the real one
[ ] title, description and picture appear when I share the link in WhatsApp
[ ] the form really arrives, and somebody reads that mailbox
[ ] it works on a cheap phone, on mobile data
[ ] I have rolled back once, to know how
```

Check the fourth and fifth twice. If a preview uses the real database, a colleague's test deletes real orders.

## When the build fails only there

Read the log from the **first** red line. Then compare: the version of Node (set it in `package.json` under `engines`), a file you forgot to commit, a package that is installed only on your computer, or an upper-case letter in a file name. Repeat it as the host does it:

```bash
git clone . /tmp/fresh && cd /tmp/fresh && npm ci && npm run build
```

`git clone .` takes only what is committed. If it works there, it will probably work everywhere.

## Try it

Publish a small project and go through the list. Send the address to three people with different phones, without explaining anything. Then publish a visible mistake on purpose, return to the previous version and time it. Finally, open a pull request and send its preview to somebody. What did they notice that you had missed?

? What does a preview deployment give you?
+ A separate address for each pull request
- A faster computer
- A printed copy
! Others can check the change before it goes live.
? A build works on Windows but fails on Vercel with "file not found". What is likely?
+ Capital letters in a file name do not match
- The internet is slow
- Too many images
! Linux treats Header.jsx and header.jsx as different files.
? Is a NEXT_PUBLIC_ variable secret?
+ No, it is included in the browser code
- Yes, always
- Yes, in production
! Use a normal variable on the server for secrets.

# Domain Name Systems (DNS) and Hosting
To put a site online you need three things: a **domain** (the name), **hosting** (a computer that serves the files) and **DNS** (which connects them).

You rent a domain from a **registrar**, usually by the year. For a `.ng` name, use a registrar accredited by NiRA. Turn on automatic renewal; many businesses have lost their name by forgetting.

The main DNS records:

* **A**: name to IPv4 address. **AAAA** is for IPv6.
* **CNAME**: name to another name, such as `www` to your host.
* **MX**: where email goes.
* **TXT**: text, used to prove ownership and protect email.

An example:

```
evolve.ng.       A      76.76.21.21
www.evolve.ng.   CNAME  cname.vercel-dns.com.
evolve.ng.       MX 10  mail.example.com.
```

(Use the values your own host gives you.)

**TTL** says how long others may remember a record. Before a move, lower it to 300 seconds a day early, and changes will spread quickly.

Types of hosting: **static** hosts (Vercel, Netlify, Cloudflare Pages) for most frontends; **shared** hosting, cheap and common for WordPress; a **virtual server**, with full control and all the work; and **cloud** platforms.

When you change DNS, copy the **MX** records too, or email stops. To check: `dig evolve.ng +short` or dnschecker.org.

## Connecting a domain, step by step

You have bought `korafoods.example` and your site runs at a host.

1. In the host's settings, add **both** `korafoods.example` and `www.korafoods.example`.
2. The host shows you the records. Copy them exactly into the registrar's DNS page.
3. **Do not touch** the MX and TXT records. They belong to the email.
4. Decide on one main address, and redirect the other to it.
5. Wait until the host has made the certificate, usually within minutes. Then check:

```bash
dig +short korafoods.example
curl -sI http://korafoods.example | head -3
curl -sI https://www.korafoods.example | grep -i location
```

The second should answer with a redirect to HTTPS, and the third should lead to your main address.

A CNAME is not allowed on the bare domain by the rules of DNS, since it would clash with the other records there. That is why hosts give you an A record for it, or your DNS provider offers something called ALIAS or "flattening".

## If the change does not show

Ask a public resolver: `dig +short korafoods.example @1.1.1.1`. If it is right there, only your computer or network remembers the old one. If it is wrong there, look for a second, forgotten record with the same name.

## Try it

Look up the A, MX and TXT records of a company you know. Which host and which email service do they use? Then write the plan for moving a small shop's site to a new host without losing one email, with times and a way back. Who should have access to the registrar's account, and what happens if that person leaves?

? Which record sends www to another name?
+ CNAME
- MX
- A
! An A record points to an IP address.
? You move DNS and email stops. What was probably forgotten?
+ The MX records
- The logo
- The CSS
! They tell others where to deliver email.
? Why lower the TTL before a move?
+ So the change spreads quickly
- To save money
- To hide the site
! Others keep old records for less time.

# Content Delivery Networks (CDNs)
Distance costs time. A visitor in Lagos asking a server in Virginia waits for the signal to cross the Atlantic, several times for each connection. A **CDN** keeps copies in many cities and answers from the nearest.

* The first visitor in a place causes a **miss**: the CDN fetches the file from the **origin** (your server) and keeps it.
* Later visitors get a **hit**, from nearby.

CDNs also absorb sudden crowds, lower your bandwidth bill, and block many attacks. Vercel and Netlify include one. Others are Cloudflare, Amazon CloudFront and Fastly.

You control what is kept with a header:

```
Cache-Control: public, max-age=31536000, immutable
```

Use this for files with a hash in the name: keep for a year. For HTML pages use something like:

```
Cache-Control: public, max-age=0, s-maxage=60, stale-while-revalidate=300
```

The browser always checks, while the CDN keeps a copy for a minute and can serve it while fetching a fresh one.

Never let a CDN keep **personal** pages. For those, use `Cache-Control: private, no-store`, or one customer may see another's account.

If people see an old version after an update, **purge** the cache or change the file's name. To check, look for headers such as `cf-cache-status` or `x-vercel-cache`: HIT or MISS.

## Measuring the difference

```bash
url=https://example.com/
for i in 1 2 3; do
  curl -s -o /dev/null -D - -w "first byte: %{time_starttransfer}s\n" "$url" \
    | grep -iE "^(age|cache-control|x-cache|cf-cache-status|x-vercel-cache):|first byte"
done
```

`age: 240` means that the copy has been lying there for four minutes. If you see MISS each time, the CDN stores nothing. Common reasons: `Cache-Control: private` or `no-store`, a `Set-Cookie` in the answer, or an address that is different for each visitor, such as `?session=...`.

## A plan for each kind of file

```
/assets/app.4f9a2c.js     public, max-age=31536000, immutable
/images/hero-800.webp     public, max-age=86400
/  and  /courses          public, max-age=0, s-maxage=60, stale-while-revalidate=300
/api/courses              public, s-maxage=60
/account, /api/me         private, no-store
```

Read the last line twice. A shared cache that stores `/account` shows the first visitor's page to the next one. It has happened to large companies. If an answer depends on **who** asks, it must never be public.

If an answer varies with a header, say so: `Vary: Accept-Encoding`. But `Vary: Cookie` or `Vary: User-Agent` creates so many versions that hardly anything is ever found again.

## Try it

Check three sites with the loop above. What do they store, and for how long? Then write the table for a site of your own and set the headers. Publish a change: after how many seconds do you see it, and does your friend see it in another city? If something wrong were stored for a year, how would you get rid of it?

? Why does a CDN make a site faster?
+ Files come from a server near the visitor
- It rewrites the code
- It removes images
! Less distance means less waiting.
? Which page must never be cached by a CDN for everyone?
+ A customer's account page
- The logo
- A public stylesheet
! Someone else could see private details.
? What is a cache miss?
+ The CDN has no copy and asks the origin
- A deleted website
- A wrong password
! It then keeps a copy for the next visitor.
