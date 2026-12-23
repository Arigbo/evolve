# How the Internet Works (Clients, Servers)
**Try it yourself.** Open your browser's developer tools (F12), choose the **Network** tab and reload a page. Each line is one request to a server. Click the first one to see its status code and headers.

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

# HTTP/HTTPS Protocols
**Try it yourself.** In a terminal, run this to see the headers a server sends:

```bash
curl -I https://example.com
```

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

# Domain Name System (DNS)
**Try it yourself.** Ask DNS for an address from your terminal:

```bash
nslookup example.com
```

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

# Web Browsers and Rendering Engines
**Try it yourself.** In the developer tools, open the **Elements** tab. You are looking at the DOM the browser built. Change some text there and watch the page update.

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

# Understanding URLs and Resources
**Try it yourself.** In the browser console, take an address apart:

```js
const url = new URL("https://shop.com/products?category=books#reviews");
url.hostname;                      // "shop.com"
url.pathname;                      // "/products"
url.searchParams.get("category");  // "books"
url.hash;                          // "#reviews"
```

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

# Introduction to Frontend vs. Backend
**Think it through.** Pick an app you use. Write down three things the frontend does, three things the backend must do, and one piece of data that travels between them.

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
**Try it yourself.** In the console, save a value, reload the page and read it. Then open the page in a new tab and try again.

```js
sessionStorage.setItem("filter", "price-low");
sessionStorage.getItem("filter");
```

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

# Anatomy of a Request-Response Cycle
**Try it yourself.** In the Network tab, open a page address that does not exist on a site you use. Find the 404 status in the list, then compare its headers with a request that succeeded.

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

# Introduction to HTML and the Web
**Try it yourself.** Save this as `index.html` and open it in a browser:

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

# Semantic HTML5 Tags
**Try it yourself.** Build this outline, then rewrite one of your older pages the same way:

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

# HTML Forms and Inputs
**Try it yourself.** Submit this form with the email missing, then with one that is wrong. The browser checks both for you.

```html
<form action="/subscribe" method="post">
  <label for="email">Email</label>
  <input id="email" name="email" type="email" autocomplete="email" required />
  <button>Subscribe</button>
</form>
```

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
**Try it yourself.** Turn on your screen reader (Narrator on Windows, VoiceOver on Mac, TalkBack on Android). Move to an icon button that has no label, then add `aria-label="Close menu"` and listen again.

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

# Image and Multimedia Elements
**Try it yourself.** Add a picture that suits the screen size and does not move the layout as it loads:

```html
<img
  src="market-800.webp"
  srcset="market-400.webp 400w, market-800.webp 800w"
  sizes="(max-width: 600px) 100vw, 600px"
  width="800" height="533" loading="lazy"
  alt="Two women arranging tomatoes at a market stall"
/>
```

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

# Structuring Content with Headings, Paragraphs, and Lists
**Try it yourself.** Take a recipe and mark it up: one `h1` for the dish, `h2` for Ingredients and Method, a `ul` for the ingredients and an `ol` for the steps.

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

# Working with Tables
**Try it yourself.** Build a small price list:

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

# Introduction to Web Components
**Try it yourself.** Paste this into a page and use `<hello-card name="Amina"></hello-card>` anywhere in it:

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

# Best Practices for Clean and Maintainable HTML
**Try it yourself.** Paste one of your pages into the W3C validator at validator.w3.org. Fix each message, starting at the top, since one mistake often causes several.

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
**Try it yourself.** Predict the colour of the paragraph before you run this:

```html
<style>
  p { color: blue; }
  .note { color: green; }
  #intro { color: red; }
</style>
<p id="intro" class="note">What colour am I?</p>
```

It is red, because an ID is more specific than a class, and a class more than an element.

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
**Try it yourself.** Most projects start with this rule. Remove it and see how the widths change:

```css
*, *::before, *::after { box-sizing: border-box; }
.card { width: 300px; padding: 15px; border: 1px solid; margin: 10px; }
```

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
**Try it yourself.** Put text over a photo and keep it readable with a dark layer:

```css
.hero {
  color: white;
  background:
    linear-gradient(rgb(0 0 0 / 0.55), rgb(0 0 0 / 0.55)),
    url("market.webp") center / cover;
}
```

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
**Try it yourself.** Apply this to a long article and compare it with the browser's default:

```css
body { font-family: system-ui, sans-serif; font-size: 1rem; line-height: 1.6; }
article { max-width: 65ch; }
h1 { font-size: clamp(1.75rem, 5vw, 3rem); line-height: 1.15; }
```

`65ch` limits lines to about 65 characters, which is comfortable to read.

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
**Try it yourself.** Build a header with the logo on the left and links on the right:

```css
header { display: flex; justify-content: space-between; align-items: center; gap: 1rem; }
nav { display: flex; flex-wrap: wrap; gap: 1rem; }
```

Change `flex-direction` to `column` and notice how the two alignment properties swap directions.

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
**Try it yourself.** This grid of cards adapts to any screen without a media query. Resize the window and watch:

```css
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(16rem, 100%), 1fr));
  gap: 1rem;
}
```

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
**Try it yourself.** Start with the phone and add to it:

```css
.layout { display: grid; gap: 1rem; }

@media (min-width: 48rem) {
  .layout { grid-template-columns: 1fr 18rem; }
}
```

Open the device toolbar in the developer tools and check at 360 pixels wide first.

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
**Try it yourself.** Notice that the movement is added only for people who have not asked for less of it:

```css
.card:hover { transform: translateY(-4px); }

@media (prefers-reduced-motion: no-preference) {
  .card { transition: transform 200ms ease-out; }
}
```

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
**Try it yourself.** Install Sass with `npm install -D sass` (the older `node-sass` is no longer maintained) and compile this:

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

# Variables, Data Types, and Operators
**Try it yourself.** Guess each answer, then check in the console:

```js
"2" + 2          // "22"
"2" - 2          // 0
5 === "5"        // false
0.1 + 0.2        // 0.30000000000000004
typeof []        // "object"
```

Use `const` by default, `let` when the value must change, and leave `var` alone.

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
**Try it yourself.** Write a loop that prints the numbers 1 to 20, but "Evo" for multiples of 3, "lve" for multiples of 5 and "Evolve" for both.

```js
for (let i = 1; i <= 20; i++) {
  if (i % 15 === 0) console.log("Evolve");
  else if (i % 3 === 0) console.log("Evo");
  else if (i % 5 === 0) console.log("lve");
  else console.log(i);
}
```

Why must the check for 15 come first?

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
**Try it yourself.** This function remembers its own count. That is a **closure**:

```js
function makeCounter() {
  let count = 0;
  return () => ++count;
}

const next = makeCounter();
next(); // 1
next(); // 2
```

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
**Try it yourself.** Work out a total with a cart of your own:

```js
const cart = [
  { item: "Shirt", price: 8000, qty: 2 },
  { item: "Cap", price: 3500, qty: 1 },
];

const total = cart.reduce((sum, line) => sum + line.price * line.qty, 0);
const names = cart.filter((line) => line.price > 5000).map((line) => line.item);
// total is 19500, names is ["Shirt"]
```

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
**Try it yourself.** Run this in the console on any page:

```js
const note = document.createElement("p");
note.textContent = "Added with JavaScript";
document.body.prepend(note);
```

Use `textContent` for text. With `innerHTML`, text typed by a user could run as code, which is a security hole called XSS.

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
