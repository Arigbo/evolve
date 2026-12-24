# Mobile Platforms Overview (iOS, Android)
Two systems run almost every phone. **Android**, led by Google, runs on devices from many makers at every price and has most of the world's users, including most in Africa and Asia. **iOS** runs only on Apple's iPhone, with strong use in North America, parts of Europe and Japan.

What this means for you:

* **Variety**: Android has thousands of screen sizes and speeds. Test on a low-cost phone, not only a new one.
* **Versions**: iPhone users update quickly. Many Android phones stay on older versions, so you must decide the oldest you will support.
* **Tools**: Android apps can be built on any computer. Building for iOS needs a Mac or a cloud build service.
* **Design habits**: Android has a system Back gesture everywhere. iOS uses a back link at the top left and a swipe from the edge.
* **Stores**: Google Play charges once for a developer account; Apple charges every year.

Choose by your audience. If your customers are market traders in Ibadan, start with Android and plan for little storage, costly data and patchy signal.

## Deciding with your own users' numbers

Do not choose from world averages. Ask, or look at the visitors of your present website:

```
Kora Foods, 1,200 visitors in a week (invented figures)
Android   86%   half of them on version 12 or older, 3 GB of memory or less
iPhone    12%
Other      2%
```

The decision writes itself: release on Android first, support older versions and test on a phone with 3 GB of memory. For a company that sells design courses to people in London, the same table might say the opposite.

Then choose the **oldest version** you will support. Going back one more version may add 5 percent of people and a week of work. Compare the two, write the decision down and look at it again once a year.

## Small differences that people notice

* On Android, Back must close a dialog, a sheet or the keyboard first, and only then leave the screen.
* On an iPhone, people swipe from the left edge. A carousel that reaches the edge gets in the way.
* Currency, dates and the keyboard follow the phone's settings. Test in another language.
* An Android phone may have a "battery saver" from the maker that stops background work.

## Try it

Ask ten people what phone they have, which version it runs and how much storage is free. (It is in Settings, under About phone.) Make a table like the one above. Which platform would you release on first, what is the oldest version you would support and which phone would you buy for testing? What would these ten people have missed if you had tested only on your own phone?

? Why must Android apps be tested on several devices?
+ Screen sizes and speeds vary widely
- Android has one phone model
- Google requires three phones
! Many makers produce devices at every price.
? What do you need to build an iOS app?
+ A Mac or a cloud build service
- Only an Android phone
- A Windows licence
! Apple's build tools run on macOS.
? Your users mostly own low-cost phones with expensive data. What should you plan for?
+ Small downloads and working offline
- Large videos on the first screen
- The newest iPhone features
! Design for the real situation of your audience.

# Native vs. Cross-Platform Development
**Native** apps are written separately for each platform: **Swift** for iOS and **Kotlin** for Android. They get new system features first and the best possible performance, but you build and maintain two apps.

**Cross-platform** tools share most of the code:

* **React Native** uses JavaScript and React and shows real native parts.
* **Flutter** uses Dart and draws its own interface.
* **Kotlin Multiplatform** shares logic and lets you keep native screens.

A **progressive web app (PWA)** is a website that can be installed. It is the cheapest to make and needs no store, but has less access to the device, especially on iOS.

How to choose:

* A business app with forms, lists and payments: cross-platform suits well.
* Heavy 3D games or unusual hardware: native, or a game engine.
* A team that knows React: React Native.

Sharing code is not magic. You still test on both, follow each platform's habits, and sometimes write a little native code. Expect to share most of it, not all.

## Four apps, four answers

* **Savings groups**: forms, lists, payments, two developers who know React. React Native.
* **A football game with 3D players.** A game engine such as Unity.
* **A price list for a wholesaler**, changed daily, for 200 regular customers. A web app that can be installed. No store and no review, and a link in WhatsApp is enough.
* **A heart-rate app for one particular watch.** Native, because it depends on new features of the system.

Notice that the answer came from the product and the team, not from a comparison of speed.

## Testing the riskiest part first

Before you decide, write down the one thing most likely to go wrong. "It must print receipts on the small Bluetooth printers our agents have." Spend **two days** on only that, in the tool you prefer, on a real phone with a real printer. If it works, the rest is ordinary. If it does not, you have lost two days and not four months.

Look at the library you would need: when was it last updated, does it support the current version, and how many people have reported the same problem without an answer?

## Try it

Describe an app you would like to make in three sentences. List the device features it needs, the skills of the people who would build it and what it must do without a network. Choose an approach and defend it. Then name the riskiest part and describe a two-day experiment that would show whether your choice is right. What result would change your mind?

? What is the main benefit of cross-platform tools?
+ One codebase serves both platforms
- No testing is needed
- They only work on iOS
! You still test and adjust for each platform.
? Which language is used for native Android apps today?
+ Kotlin
- Swift
- Dart
! Swift is for iOS and Dart is used with Flutter.
? What suits a React team building a booking app?
+ React Native
- A 3D game engine
- Two separate native apps
! It uses skills the team already has.

# Development Tools & IDEs
For React Native you need:

* **Node.js** and a code editor such as **VS Code**.
* **Expo**: tools and libraries that handle most of the native setup.
* **Expo Go**, or a **development build**, on your own phone to see changes at once.
* **Android Studio** for the Android emulator and SDK.
* **Xcode** for the iOS simulator, on a Mac only.

Useful VS Code additions are ESLint for mistakes, Prettier for formatting and the React Native tools for debugging.

**Fast Refresh** updates the app a moment after you save and keeps what is on screen, so you can adjust and look, adjust and look.

An **emulator** is convenient, but a real phone tells the truth about speed, touch, the camera, sunlight and poor networks. Emulators also need a strong computer; with 8 GB of memory or less, use a real phone by cable or Wi-Fi.

If something strange happens, clear the cache first: `npx expo start --clear`. Then run `npx expo-doctor`, which checks for mismatched versions.

## A checklist for the first day

```bash
node --version               # an LTS version, such as 22 or later
npx create-expo-app@latest hello
cd hello
npx expo start
```

Then connect your phone. If scanning the code does not work, go through this in order:

1. Are the phone and the computer on the **same** Wi-Fi, and not on a guest network?
2. Does a firewall on the computer block Node?
3. Try `npx expo start --tunnel`.
4. On Android, use a cable: turn on USB debugging, run `adb devices`, then press `a` in the terminal.

`adb devices` should show the phone as "device". "unauthorized" means that a question is waiting on the phone's screen.

## Let the tools catch mistakes

Ask your editor to format and to check on every save. Then run the same checks with one command before each commit:

```bash
npx expo lint
npx tsc --noEmit         # if you use TypeScript
npx expo-doctor
```

`expo-doctor` is the one to remember when something that worked yesterday is broken today. Very often a library has a version that does not match your SDK, and `npx expo install --check` offers to repair it.

## Try it

Set everything up and get the first screen onto your own phone. Change a word and watch it update. Then cause two common problems on purpose: put the phone on mobile data, and install a wrong version of a library with plain `npm install`. Note what each looks like. Would you recognise it next month, at the end of a long day?

? What does Fast Refresh do?
+ Shows code changes in the app almost at once
- Speeds up the internet
- Clears the phone's storage
! It keeps the app's current state where it can.
? Your computer has little memory. What is the best way to test?
+ Use a real phone
- Run two emulators
- Do not test
! Emulators need a lot of memory.
? Which tool is needed for the iOS simulator?
+ Xcode
- Android Studio
- Photoshop
! It runs only on a Mac.

# Mobile App Lifecycle
A phone can interrupt your app at any moment: a call, a message, a locked screen. An app is therefore always in one of a few states:

* **Active**: on screen and in use.
* **Inactive** (iOS): changing, for example when a call arrives.
* **Background**: still in memory, not visible, with little time to work.
* **Ended**: closed by the person or by the system to free memory.

The system may end a background app **without warning**. So save important things as they happen, not when the app closes.

```jsx
import { AppState } from "react-native";

useEffect(() => {
  const sub = AppState.addEventListener("change", (state) => {
    if (state === "active") refreshBalance();
    else saveDraft();
  });
  return () => sub.remove();
}, []);
```

When people come back, refresh anything old, and for sensitive apps such as banking ask for a fingerprint again. In the background, stop timers, video and location, which use the battery.

Test it: open a half-filled form, take a call, open the camera, come back. Is your text still there?

## Saving a draft the simple way

Do not wait for the app to go to the background. Save shortly after each change:

```jsx
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

export function useDraft(key, initial = "") {
  const [text, setText] = useState(initial);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(key).then((saved) => {
      if (saved !== null) setText(saved);
      setReady(true);
    });
  }, [key]);

  useEffect(() => {
    if (!ready) return;                       // don't overwrite the draft with ""
    const timer = setTimeout(() => AsyncStorage.setItem(key, text), 400);
    return () => clearTimeout(timer);
  }, [key, text, ready]);

  return { text, setText, ready, clear: () => AsyncStorage.removeItem(key) };
}
```

The `ready` flag prevents a classic mistake: the empty first value being saved over the draft before it has been read. The timer waits until typing pauses, so that you do not write to storage for every letter.

## Making the system kill your app

On Android, open Developer options and turn on "Don't keep activities". Now the system closes your screen each time you leave it, just as a phone with little memory does. Many apps that seemed solid lose the form, the scroll position and the place in the app.

## Try it

Use `useDraft` in a form with a long text field. Type something, and then: take a call, lock the phone, open the camera, and remove the app from the recent list. What survived each time? Then decide for three kinds of data (a half-written message, a password, a shopping basket) whether they should be there tomorrow.

? What can happen to a background app at any time?
+ The system may end it to free memory
- It becomes faster
- It is uploaded to the store
! There may be no warning.
? When should a long form be saved?
+ As the person types or changes fields
- Only when the app closes
- Once a week
! The app may be ended before a closing step runs.
? What should stop when the app goes to the background?
+ Timers, video and location that are not needed
- Saving data
- The operating system
! They drain the battery with nobody watching.

# App Store & Play Store Basics
Most people get apps from the **Apple App Store** or **Google Play**. Both check apps before publishing them.

To publish you need a developer account, a unique **app identifier** such as `com.evolve.expenses` (it cannot be changed later), a signed build, and a store page: name, description, icon, screenshots and a **privacy policy**.

Common reasons for rejection:

* the app crashes or is unfinished
* reviewers cannot sign in, so always give a test account
* it asks for permissions with no clear reason
* the description promises something the app does not do
* digital goods are sold without following the store's payment rules

You must also declare what data you collect. Be accurate; this includes data taken by any libraries you added.

**App store optimisation** helps people find you: a clear name, honest words people search for, and a first screenshot that shows the benefit.

Start the account early. Identity checks can take days, and Google asks new personal accounts to run a test with real people before release. Rules change, so read the current ones.

## A store page that answers questions

Compare two first lines for an expense app:

* "Kora is a revolutionary next-generation financial management solution."
* "Write down what you spend in five seconds. Works without internet."

Only the second tells somebody whether they want it. On most phones, people see the icon, the name and two or three screenshots before they decide. So let the first screenshot show the main benefit, with a caption of a few words, and use a screen with believable content instead of an empty one.

## What to prepare months ahead

```
Developer accounts     identity checks can take days; use the organisation's name
App identifier         com.kora.expenses  (you cannot change it later)
Privacy policy         a public page that says what you collect and why
Test account           for reviewers, with example data already inside
Data declarations      include what your libraries collect
Testers                real people who promise to use it for two weeks
Support address        an email that somebody reads
```

The test account causes many rejections. If your app needs a code by SMS to sign in, reviewers cannot get in. Give them a number with a fixed code, and explain it in the notes.

## Try it

Choose three apps like the one you want to make and read their most recent one-star reviews. List the complaints that appear more than once. Each is an opportunity. Then write your own name, a short description of up to 80 characters and captions for four screenshots. Show them to someone for ten seconds: can they say what the app does and for whom?

? Which app detail can never be changed after publishing?
+ The app identifier
- The description
- The screenshots
! Choose something like com.company.app carefully.
? What should you give reviewers if your app needs an account?
+ A working test account
- Your own password
- Nothing
! They reject what they cannot open.
? Whose data collection must you declare?
+ Your own and that of the libraries you use
- Only your own
- Nobody's
! Third-party code inside the app counts too.

# Setting Up React Native Environment
The quickest start uses **Expo**, which React Native's own documentation recommends for new apps.

```bash
npx create-expo-app@latest expenses
cd expenses
npx expo start
```

Install **Expo Go** on your phone and scan the QR code. The phone and computer must be on the same Wi-Fi; if that is blocked, use `npx expo start --tunnel`.

What you get:

* `app/`: screens. With **Expo Router**, each file is a route.
* `assets/`: images and fonts.
* `app.json`: name, icon, identifiers, permissions.
* `package.json`: libraries.

Add libraries that contain native code with `npx expo install expo-camera`. It picks the version that matches your SDK; plain `npm install` might not.

Expo Go contains a fixed set of native modules. When you need others, create a **development build**, your own version of Expo Go, with `npx expo run:android` or in the cloud with EAS Build.

If the app will not load, check the Wi-Fi, then `npx expo start --clear`, then `npx expo-doctor`. Commit to Git as soon as the first screen works.

## Understanding what happens when you save

The terminal program is called **Metro**. It takes all your files, turns them into JavaScript that the phone understands and sends them over the network. The app on the phone is a shell that runs what it receives. This explains a lot:

* "Unable to resolve module" is Metro's voice: a wrong path, or a package you have not installed.
* A red screen is the phone's voice: the code arrived, and failed while running.
* If nothing changes when you save, the connection has gone. Press `r` in the terminal to reload.
* After changing `app.json` or a file such as `babel.config.js`, restart Metro with `--clear`.

## The first screen of your own

```jsx
// app/index.jsx
import { StyleSheet, Text, View } from "react-native";

export default function Home() {
  return (
    <View style={styles.page}>
      <Text style={styles.title}>Spent today</Text>
      <Text style={styles.amount}>₦0</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 24, justifyContent: "center", gap: 8 },
  title: { fontSize: 18, color: "#555" },
  amount: { fontSize: 40, fontWeight: "700" },
});
```

The template contains many example files. `npm run reset-project` moves them away, so that you can start with a clean folder.

## Try it

Create the project, put the screen above on your phone and commit it. Then cause three errors: misspell an import, leave out a closing tag and write text outside `<Text>`. For each, note whether the terminal or the phone told you, and which line it named. Repair them using only the message.

? Why use npx expo install for libraries?
+ It chooses versions that match your Expo SDK
- It is the only way to use npm
- It deletes old code
! Mismatched native versions cause crashes.
? Your phone cannot connect to the project. What should you check first?
+ That both are on the same Wi-Fi network
- The app's icon
- The store account
! Or use tunnel mode if the network blocks it.
? When do you need a development build?
+ When you use native modules that Expo Go does not include
- For every new screen
- Only on Fridays
! It is your own version of Expo Go.

# Building with Expo
**Expo** is a framework for React Native, and the React Native team recommends using one for new apps. It handles the native parts, so you can write an app for both platforms from any computer, including Windows.

```bash
npx create-expo-app@latest savings
cd savings
npx expo start
```

Scan the code with your phone and the app opens. When you save a file, it updates in about a second.

You will meet three ways to run it:

* **Expo Go**: a ready-made app for learning. It includes only Expo's own native modules
* **Development build**: your own version, which can include any native library. Move to this for real projects
* **Production build**: what goes to the stores

Camera, location, notifications and secure storage come as packages. Install them this way, so the version matches:

```bash
npx expo install expo-camera
```

You should not need to edit the `ios` and `android` folders. Settings go in `app.json`, and Expo creates those folders from it.

**EAS Build** makes store-ready files on Expo's servers, which means you can build an iPhone app without owning a Mac. Free plans have monthly limits.

## Knowing which build you need

```
I want to...                              Use
learn, or try an idea                     Expo Go
use a library with its own native code    a development build
let ten friends try it                    a preview build, shared by link
publish                                   a production build
repair a wrong word today                 an over-the-air update
```

If you see "Cannot find native module", you are almost certainly in the second row: the library is installed in your project, but the app on the phone was built without it. Make a new development build:

```bash
npx expo install expo-dev-client
npx expo run:android            # on your computer, with Android Studio
eas build --profile development --platform android    # or in the cloud
```

You only rebuild when something **native** changes. In between, JavaScript arrives as usual.

## Settings that change with the environment

Rename `app.json` to `app.config.js` when you need logic:

```js
const isDev = process.env.APP_VARIANT === "development";

export default {
  name: isDev ? "Savings (dev)" : "Savings",
  slug: "savings",
  android: { package: isDev ? "com.kora.savings.dev" : "com.kora.savings" },
  ios: { bundleIdentifier: isDev ? "com.kora.savings.dev" : "com.kora.savings" },
};
```

With two identifiers, the test version and the real one can be on your phone side by side, and you will never enter test data into the real one by mistake.

## Try it

Create a project and add a package with native code, such as `react-native-mmkv`. Open it in Expo Go and read the error. Then make a development build and see it work. How long did it take? Write a sentence for a colleague that explains when they must rebuild and when saving is enough.

? What is Expo Go for?
+ Trying your app quickly while learning
- Publishing to the stores
- Editing photos
! Real projects move to a development build.
? Why use `npx expo install`?
+ It picks the version that matches your Expo version
- It is shorter
- It removes packages
! Mismatched native packages cause crashes.
? How can you build for iPhone without a Mac?
+ With a cloud service such as EAS Build
- By renaming the Android file
- You cannot
! The build runs on machines in the cloud.

# JSX & Components
A **component** is a function that returns what should be on screen. **JSX** is the markup-like syntax inside JavaScript.

```jsx
import { StyleSheet, Text, View } from "react-native";

export default function ExpenseCard({ title, amount }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text>₦{amount.toLocaleString()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, gap: 4 },
  title: { fontWeight: "600" },
});
```

There is no HTML. Use `View` instead of `div`, `Text` for **all** text, `Image` for pictures and `TextInput` for fields. Text outside a `<Text>` crashes the app.

Curly brackets hold any JavaScript expression. Component names start with a capital letter. Return one parent element, or wrap several in `<>...</>`.

Be careful with `{count && <Badge />}`: when `count` is 0, React Native tries to show the 0 outside `Text` and fails. Write `{count > 0 && <Badge />}`.

Split a component when part of it repeats or is hard to follow.

## Splitting a crowded screen

A screen shows a heading, a total, filters and a list. Start with the names, as if they already existed:

```jsx
export default function ExpensesScreen() {
  const expenses = useExpenses();
  return (
    <Screen>
      <TotalCard amount={sum(expenses)} />
      <CategoryFilter />
      <ExpenseList items={expenses} />
    </Screen>
  );
}
```

You can understand it in five seconds. Each part has one job and can be changed alone. Split when a part repeats, when it has its own state or when you need to scroll to read it. Do not make a component out of every `View`.

## Letting the parent fill in the middle

```jsx
import { StyleSheet, Text, View } from "react-native";

function Card({ title, children }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      {children}
    </View>
  );
}

function Example() {
  return (
    <Card title="This week">
      <Text>₦12,500 on transport</Text>
      <Text>₦8,000 on food</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, borderRadius: 12, backgroundColor: "#fff" },
  title: { fontWeight: "600", marginBottom: 8 },
});
```

`children` is whatever stands between the tags. The card decides how things look and does not need to know what they are. That is why the same card can hold a chart tomorrow.

Never define a component **inside** another component. It becomes a new one with every drawing, and text fields inside it lose the cursor after each letter.

## Try it

Take a screenshot of an app you use and draw a box around every component, with a name. Mark which ones repeat. Build one, such as a message row, with props for the changing parts, and show it three times with different data, including a very long name. What breaks first, and how do you repair it?

? Where must text be placed in React Native?
+ Inside a Text component
- Directly in a View
- In a div
! Loose text causes an error.
? Which replaces an HTML div?
+ View
- Box
- Section
! View is the basic container.
? What is wrong with {count && <Badge />} when count is 0?
+ It tries to display 0 outside Text
- It shows two badges
- Nothing
! Use count > 0 so the result is true or false.

# Props & State
**Props** are values passed into a component by its parent. They are read-only. **State** is data a component remembers and can change. Changing state makes React draw the component again.

```jsx
function Counter({ label, step = 1 }) {
  const [count, setCount] = useState(0);
  return (
    <Pressable onPress={() => setCount((c) => c + step)}>
      <Text>{label}: {count}</Text>
    </Pressable>
  );
}
```

`label` and `step` are props; `count` is state.

Rules to remember:

* Never change state directly. `items.push(x)` does nothing visible; use `setItems([...items, x])`.
* When the new value depends on the old, pass a function: `setCount((c) => c + 1)`.
* Do not store what you can calculate. If you have `expenses`, work out the total; do not keep it in a second state that can disagree.

When two components need the same data, **lift state up** to their closest shared parent and pass it down, with a function to change it. Data goes down through props; events come up through functions.

## One source of truth

An app shows a list, a total and a filter. How much state is needed?

```jsx
import { useState } from "react";

export function useExpenses() {
  const [expenses, setExpenses] = useState([]);
  const [category, setCategory] = useState("all");

  const visible = category === "all"
    ? expenses
    : expenses.filter((e) => e.category === category);
  const total = visible.reduce((sum, e) => sum + e.amount, 0);

  const add = (expense) => setExpenses((all) => [expense, ...all]);
  const remove = (id) => setExpenses((all) => all.filter((e) => e.id !== id));
  const change = (id, patch) =>
    setExpenses((all) => all.map((e) => (e.id === id ? { ...e, ...patch } : e)));

  return { visible, total, category, setCategory, add, remove, change };
}
```

Two pieces of state. `visible` and `total` are calculated and can therefore never be wrong. Every change creates a **new** list or a new object, and that is how React notices it.

## A mystery you will meet

```jsx
setCount(count + 1);
setCount(count + 1);
console.log(count);
```

If `count` was 0, it becomes 1 and not 2, and the log shows 0. During one drawing, `count` is a fixed value, like a photograph. Write `setCount((c) => c + 1)` twice and you get 2.

## Try it

Build a small screen with the hook above: a form, a filter with three categories, a list with a delete button and the total. Then try the wrong way as well: keep the total in its own state, and find a sequence of taps after which it no longer matches the list. Explain to somebody why the first version cannot have this fault.

? Which can a component change itself?
+ Its state
- Its props
- Its parent's props
! Props belong to the parent.
? How do you add an item to a list in state?
+ setItems([...items, x])
- items.push(x)
- items = x
! A new array tells React that something changed.
? Two sibling components need the same value. Where should it live?
+ In their closest shared parent
- In both separately
- In the store page
! That is called lifting state up.

# Styling with StyleSheet
Styles are JavaScript objects. Names use camelCase, and numbers have no unit.

```jsx
const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    paddingHorizontal: 20,
    justifyContent: "center",
    borderRadius: 10,
    backgroundColor: "#3b2fd6",
  },
  disabled: { opacity: 0.5 },
});

<View style={[styles.button, isBusy && styles.disabled]} />
```

An array combines styles, and later ones win.

Differences from CSS: no selectors, no cascade, and almost no inheritance. Text styles pass only from a `Text` to a `Text` inside it. So create your own `AppText` component with your font and use it everywhere.

Keep values in a **theme** file (colours, spacing, type) rather than repeating them. For dark mode, `useColorScheme()` returns `"light"` or `"dark"`.

For shadows and other differences use `Platform.select({ ios: {...}, android: {...} })`.

Some teams prefer **NativeWind**, which brings Tailwind class names. Learn plain styles first, so you understand what it produces.

## A theme that also works in the dark

```jsx
// theme.js
import { useColorScheme } from "react-native";

const colours = {
  light: { page: "#ffffff", text: "#1b1b1f", quiet: "#5b5b66", action: "#3b2fd6", onAction: "#ffffff" },
  dark:  { page: "#121216", text: "#f2f2f5", quiet: "#a9a9b5", action: "#a9a2ff", onAction: "#121216" },
};
export const space = { s: 8, m: 16, l: 24 };

export function useTheme() {
  return colours[useColorScheme() === "dark" ? "dark" : "light"];
}
```

```jsx
import { Text } from "react-native";
import { useTheme } from "./theme";

export function AppText({ quiet = false, style, ...props }) {
  const c = useTheme();
  return <Text {...props} style={[{ fontSize: 16, color: quiet ? c.quiet : c.text }, style]} />;
}
```

Names describe the **role** (`quiet`, `action`), and not the colour. In the dark, "action" becomes a lighter purple, because the dark one would be hard to read on black. No screen has to know that.

## When the layout refuses to behave

Give every box a different background for a minute, such as `{ backgroundColor: "tomato" }`. You will see at once which one is too small. Three frequent causes: a parent without `flex: 1`, so that the child has no space to fill. A long text in a row that pushes everything else off the screen: give it `flexShrink: 1`. And an image without a width and height, which is simply invisible.

## Try it

Build a card with a picture, a long title and a price in a row. Test it with a title of 5 letters and one of 90. Then add the theme and switch your phone to dark mode while the app is open. Check the contrast of each pair of colours with a contrast checker. Which pair failed?

? How do you combine two styles?
+ Put them in an array
- Join them with a plus sign
- Use a CSS class
! Later items override earlier ones.
? Why create your own AppText component?
+ Text styles are not inherited from a View
- Text cannot be styled
- It makes text shorter
! It keeps the font and size consistent.
? What does useColorScheme return?
+ Whether the device uses light or dark mode
- A list of brand colours
- The screen's brightness
! Use it to choose your theme.

# Handling User Input
`TextInput` collects text. A **controlled** input keeps its value in state.

```jsx
const [amount, setAmount] = useState("");
const [error, setError] = useState("");

const save = () => {
  const value = Number(amount.replaceAll(",", ""));
  if (!value || value <= 0) return setError("Enter an amount above 0");
  setError("");
  onSave(value);
};

<Text>Amount (₦)</Text>
<TextInput
  value={amount}
  onChangeText={setAmount}
  keyboardType="decimal-pad"
  accessibilityLabel="Amount in naira"
/>
{error !== "" && <Text accessibilityRole="alert">{error}</Text>}
```

Help people type less. Choose the right `keyboardType`, set `autoComplete` (`email`, `tel`, `one-time-code`), turn off `autoCapitalize` for emails and use `returnKeyType="next"` to move along.

The **keyboard** hides the lower part of the screen. Wrap forms in `KeyboardAvoidingView` or use react-native-keyboard-controller, and check on a small phone. In scroll views add `keyboardShouldPersistTaps="handled"`, or the first tap on Save only closes the keyboard.

Show errors next to the field, after people finish with it, and never clear what they typed. For long forms use React Hook Form.

## Amounts as people type them

People write "2500", "2,500", "₦2 500" and "2.5k". Handle the common ones and refuse the rest kindly:

```js
export function parseNaira(text) {
  const clean = text.replace(/[₦,\s]/g, "");
  if (!/^\d+(\.\d{1,2})?$/.test(clean)) return null;
  const kobo = Math.round(Number(clean) * 100);
  return kobo > 0 && kobo <= 1_000_000_000 ? kobo : null;
}
```

It returns whole **kobo**, because amounts with decimals add up inexactly (`0.1 + 0.2` is not quite `0.3`). It has an upper limit of ₦10 million, which catches a finger that stayed on the 0. Keep such functions outside the component, so that you can test them in a second.

## Moving smoothly through a form

```jsx
const amountRef = useRef(null);

<>
  <TextInput
    value={title}
    onChangeText={setTitle}
    accessibilityLabel="What was it for?"
    returnKeyType="next"
    submitBehavior="submit"
    onSubmitEditing={() => amountRef.current?.focus()}
  />
  <TextInput
    ref={amountRef}
    value={amount}
    onChangeText={setAmount}
    accessibilityLabel="Amount in naira"
    keyboardType="decimal-pad"
  />
</>
```

The key on the keyboard leads to the next field, and nobody has to close the keyboard and look for it. `submitBehavior="submit"` keeps the keyboard open in between.

## Try it

Build a form with a title, an amount and a date. Fill it in with one hand, standing up. Count the taps, and remove two of them. Then test `parseNaira` with ten inputs, including an empty one, a minus sign, two points and a very large number. Which would a real person type by accident, and does your message help them?

? What type does TextInput always give you?
+ Text, even for numbers
- A number
- A date
! Convert and check it yourself.
? People must tap Save twice. What is the likely cause?
+ The first tap only closes the keyboard
- The phone is broken
- The button is too large
! Set keyboardShouldPersistTaps to "handled".
? When a form has an error, what must you never do?
+ Clear what the person typed
- Show a message
- Mark the field
! Retyping makes people give up.

# Navigation (React Navigation)
**React Navigation** is the standard library for moving between screens. **Expo Router**, included in new Expo projects, is built on it and creates routes from files.

```jsx
const Stack = createNativeStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Expenses" component={ExpensesScreen} />
        <Stack.Screen name="Details" component={DetailsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// in ExpensesScreen
navigation.navigate("Details", { id: 42 });

// in DetailsScreen
const { id } = route.params;
```

With Expo Router, `app/details/[id].jsx` is the same screen: go there with `router.push("/details/42")` and read it with `useLocalSearchParams()`. These parameters arrive as text.

Pass an **id**, not the whole object, so the screen always loads current data and links work.

Usual structure: tabs for main sections, with a stack inside each. Show different screens to signed-in and signed-out people rather than moving them after the fact.

**Deep links** open a screen from a message or notification. Test the Android Back button on every screen.

## Signed in or signed out

Do not send people to the login screen after the fact. Decide which screens **exist**:

```jsx
function RootNavigator() {
  const { status } = useSession();               // "loading", "in" or "out"
  if (status === "loading") return <SplashScreen />;
  return (
    <Stack.Navigator>
      {status === "in" ? (
        <>
          <Stack.Screen name="Home" component={HomeTabs} options={{ headerShown: false }} />
          <Stack.Screen name="Details" component={DetailsScreen} />
        </>
      ) : (
        <Stack.Screen name="SignIn" component={SignInScreen} options={{ title: "Sign in" }} />
      )}
    </Stack.Navigator>
  );
}
```

When the status changes, the navigator changes by itself. After signing out, nobody can press Back and return to the bank balance, because that screen no longer exists. The "loading" state prevents a flash of the login screen each time the app opens.

## Refreshing when people come back

In a stack, the list stays alive underneath the details screen. If you change something there and go back, the list may show the old value. Load again when it gets the focus:

```jsx
useFocusEffect(
  useCallback(() => {
    reload();
  }, [reload])
);
```

A library such as TanStack Query does this through its cache, which is usually the tidier solution.

## Try it

Draw the navigation of an app with four main screens, a login and a details page. Mark tabs and stacks. Build it, then walk through it using only Android's Back button: does each press do what you expect, and does the last one leave the app? Finally, open a details screen from a link while the app is closed. Where does Back lead then?

? What should you pass to a details screen?
+ An id
- The whole database
- A screenshot
! The screen can then load up-to-date data.
? What does a stack navigator do?
+ Places new screens on top, with Back to return
- Shows tabs at the bottom
- Saves files
! Like a pile of cards.
? In Expo Router, what creates a route?
+ A file in the app folder
- A row in a database
- A push notification
! The file's path becomes the address.

# File-Based Navigation with Expo Router
**Expo Router** turns files into screens. Add a file in the `app` folder and you have a new route.

```
app/_layout.jsx         the frame around the screens
app/index.jsx           /
app/goals/index.jsx     /goals
app/goals/[id].jsx      /goals/42
```

A layout decides how screens are shown, for example as a stack:

```jsx
import { Stack } from "expo-router";

export default function Layout() {
  return <Stack screenOptions={{ headerTitleAlign: "center" }} />;
}
```

Move between screens and read the address:

```jsx
import { Link, useLocalSearchParams } from "expo-router";

<Link href={`/goals/${goal.id}`}>Open goal</Link>

const { id } = useLocalSearchParams();
```

Because every screen has an address, **deep links** work without extra code. A notification can open `/goals/42` directly, and the same app can run on the web.

A folder in brackets, such as `(tabs)`, groups screens without changing the address.

Check who may see a screen in the layout, not on each one, so you cannot forget. The server must check too; hiding a screen protects nothing.

## A complete small structure

```
app/
  _layout.jsx            decides who sees what
  sign-in.jsx
  (app)/
    _layout.jsx          the tabs
    index.jsx            /
    goals/
      _layout.jsx        a stack inside the tab
      index.jsx          /goals
      [id].jsx           /goals/42
  +not-found.jsx         any other address
```

```jsx
// app/_layout.jsx
import { Stack } from "expo-router";
import { SessionProvider, useSession } from "../session";

function Screens() {
  const { user } = useSession();
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={Boolean(user)}>
        <Stack.Screen name="(app)" />
      </Stack.Protected>
      <Stack.Protected guard={!user}>
        <Stack.Screen name="sign-in" />
      </Stack.Protected>
    </Stack>
  );
}

export default function Layout() {
  return <SessionProvider><Screens /></SessionProvider>;
}
```

`Stack.Protected` (in recent versions of Expo Router) keeps the rule in one place. A new screen inside `(app)` is protected without anybody having to remember.

## Testing a link

```bash
npx uri-scheme open "savings://goals/42" --android
```

Replace `savings` with the `scheme` in your `app.json`. Try it with the app open, in the background and closed. And try `goals/99999`, which does not exist. The screen must say "This goal was not found", with a way back, and not stay blank.

Remember that `id` arrives as text. `goals.find((g) => g.id === id)` finds nothing if your ids are numbers.

## Try it

Build the structure above with invented data. Sign in and out and check that the protected screens really disappear. Test three links from the terminal. Then add a screen for editing a goal: which file would you create, and what would its address be? Decide whether it should be a normal screen or open as a sheet from below.

? How do you add a screen in Expo Router?
+ Add a file to the `app` folder
- Edit the Android folder
- Ask the app store
! The file's path becomes the route.
? What does `[id].jsx` match?
+ Any value in that part of the address
- Only the word "id"
- Nothing
! Read it with `useLocalSearchParams`.
? What do addresses for every screen make easy?
+ Opening a certain screen from a link or notification
- Charging the phone
- Smaller fonts
! These are called deep links.

# Mobile UI Patterns
People know how apps usually work. Using familiar patterns means they have nothing to learn.

* **Bottom tabs**: three to five main sections.
* **Stack**: a screen slides in, and Back returns.
* **Bottom sheet**: a panel from below for choices, leaving the context visible.
* **Lists and cards**: lists for scanning, cards for mixed content.
* **Floating button** (mostly Android): the one main action.
* **Pull to refresh**.
* **Skeleton screens**: grey shapes while loading, which feel quicker than a spinner.

Respect each platform. **Material Design** guides Android and the **Human Interface Guidelines** guide iOS. Dialogs, switches and date pickers look different on each; the built-in ones feel right to people.

Every screen needs four versions: **loading**, **empty**, **error** and **full**. An empty list should say what belongs there and offer the first step: "No expenses yet. Add your first one."

Do not fill the first minute with a tour. Let people start, and explain at the moment something is needed.

## Designing the four versions of one screen

Take a list of customer orders:

* **Loading**: five grey rows in the shape of real ones. Show them only if loading takes longer than about a third of a second, or they flicker.
* **Empty**: "No orders yet. Share your shop link and the first one will appear here." With a button that shares the link.
* **Error**: "Orders could not be loaded." With "Try again", and the old list still visible if you have it.
* **Full**: think of 3 orders, and of 3,000. When does it need a search?

There is a fifth that is often forgotten: **empty because of a filter**. "No orders match 'returned'" needs a "Clear filter" button, and not advice on how to get your first order.

## Undo instead of "Are you sure?"

Asking for confirmation at each step teaches people to press OK without reading. For anything you can reverse, do it at once and offer a way back:

```
Expense deleted                         UNDO
```

Keep a real question for what cannot be undone, and name the action on the button: "Delete account" and "Keep account", never "Yes" and "No".

## Try it

Choose a screen from an app you use and find out how each of its versions looks: turn off the network, use a new account, filter until nothing is left. Which versions are missing or unhelpful? Redesign one of them on paper, with the exact words. Show it to somebody and ask, "What would you do next?"

? What should an empty list screen do?
+ Explain what goes there and offer a first step
- Show a blank page
- Show an error
! It is often a new user's first view.
? Why use the platform's own date picker?
+ It feels familiar and works as people expect
- It is always more colourful
- Other pickers are banned
! It also handles accessibility for you.
? What does a skeleton screen show?
+ The shape of content while it loads
- An error code
- The app's source code
! It makes waiting feel shorter.

# Prototyping Tools (Figma, Sketch)
A prototype answers questions before you spend weeks coding. **Figma** works in the browser on any system and is free to start. **Sketch** is a Mac app with a similar purpose.

For mobile work:

* Start with a **frame** of a small phone, about 360 wide, not the biggest one.
* Use the free **UI kits** from Apple and Google, so system bars, keyboards and dialogs look right.
* Show the **keyboard**. It covers around half the screen, and many designs forget it.
* Link screens in Prototype mode, and include Back.
* Open it on a real phone with the Figma app and hold it as your users will.

Think in React Native terms as you draw. **Auto layout** works like Flexbox, and **variables** become your theme file.

Test the main task with five people before writing code. Moving a button in Figma takes seconds; moving it later touches layout, state, navigation and tests.

Leave out what is standard. You need not draw every system permission dialog, but do note when it appears.

## A prototype in one afternoon

You want to know whether people can record an expense quickly. Do not draw the whole app:

1. **Paper**, 15 minutes: three different ideas for the form.
2. **Figma**, two hours: the best idea in five frames, namely list, form, keyboard open, saved and an error.
3. **Links**: every frame has a way forward and a way back.
4. **Phone**: open it in the Figma app.
5. **Five people**, ten minutes each: "You have just paid ₦2,500 for a taxi. Write it down."

Watch silently. If three out of five look for the category before the amount, change the order. That took one afternoon. The same discovery after release costs a week and some bad reviews.

## Handing over to yourself or to a developer

Write what a picture cannot show, beside each frame:

```
Amount field   focused when the screen opens; decimal keyboard
Save           disabled until the amount is above 0
Long title     two lines, then "..."
Offline        saves on the phone and shows "Waiting to send"
Screen reader  "Amount in naira, required"
```

Use real content: "Generator fuel, Ikeja branch" and not "Title". Real words are longer, and they reveal layout problems while they are still cheap.

## Try it

Follow the five steps for one task in an app of yours. Note where each person hesitated and what they said. Change one thing and test with two more people. Then write the notes for the developer. If you build it yourself, compare the finished screen with the prototype: what did you have to decide while coding that the prototype had left open?

? What size should you begin designing at?
+ A small phone, about 360 wide
- A desktop screen
- The largest tablet
! It is easier to expand than to squeeze.
? What do mobile designs often forget to show?
+ The keyboard covering half the screen
- The app's name
- The colour palette
! Fields and buttons can end up hidden behind it.
? What is auto layout in Figma similar to?
+ Flexbox
- A database
- An API
! That makes it easy to turn into code.

# Touch Interactions & Gestures
In React Native, `Pressable` handles touches and tells you when it is pressed:

```jsx
<Pressable
  onPress={save}
  hitSlop={8}
  accessibilityRole="button"
  style={({ pressed }) => [styles.button, pressed && { opacity: 0.7 }]}
>
  <Text style={styles.label}>Save</Text>
</Pressable>
```

`hitSlop` makes the touch area bigger than the visible one. Aim for at least 44 by 44 points on iOS and 48 by 48 dp on Android, with space between.

Always show an immediate change when pressed. While saving, disable the button, or a slow network plus an impatient thumb gives you two orders.

For swipes, drags and pinches use **React Native Gesture Handler**, with **Reanimated** for smooth movement. Both do the work on the native side, so it stays smooth when JavaScript is busy.

Gestures are invisible, so offer a button too. Do not take over system gestures such as swiping from the edge. **Haptics**, a tiny vibration, is good for confirming important actions. Use it rarely.

## A button that can only be pressed once

```jsx
import { useRef, useState } from "react";
import { ActivityIndicator, Pressable, Text } from "react-native";

export function ActionButton({ title, onPress }) {
  const [busy, setBusy] = useState(false);
  const running = useRef(false);

  const press = async () => {
    if (running.current) return;           // the second tap of a double tap
    running.current = true;
    setBusy(true);
    try {
      await onPress();
    } finally {
      running.current = false;
      setBusy(false);
    }
  };

  return (
    <Pressable
      onPress={press}
      disabled={busy}
      accessibilityRole="button"
      accessibilityState={{ disabled: busy, busy }}
      style={({ pressed }) => ({ minHeight: 48, justifyContent: "center", opacity: pressed || busy ? 0.6 : 1 })}
    >
      {busy ? <ActivityIndicator /> : <Text>{title}</Text>}
    </Pressable>
  );
}
```

Why a ref **and** state? State updates the drawing, but two very quick taps can both arrive before React has drawn again. The ref changes immediately. The server should still recognise repeats, because the button cannot help if the app restarts.

## Where thumbs reach

Hold your phone in one hand and see what your thumb can reach without moving your grip. The top corners are hard. Put the main action low, and put dangerous ones where nobody lands by accident. Do not place "Delete" directly beside "Save".

## Try it

Use the button with a function that waits two seconds, and tap as fast as you can. How many calls arrive? Remove the ref and try again on a slow phone. Then find three touch areas in an app that are smaller than 48 by 48 and enlarge them, first with `hitSlop` and then with padding. What is the difference for somebody who cannot see where the area ends?

? What does hitSlop do?
+ Extends the touchable area beyond what is visible
- Slows down a tap
- Adds a shadow
! It helps with small icons.
? How do you prevent double orders from repeated taps?
+ Disable the button while saving
- Make the button smaller
- Remove the button's label
! Also make the server ignore repeats.
? Why should a swipe action also have a visible button?
+ Many people will not discover the gesture
- Swiping breaks the phone
- Buttons are faster to code
! Nothing on screen hints at a gesture.

# Responsive Layouts
React Native lays things out with **Flexbox**. Unlike on the web, `flexDirection` is `column` by default, and sizes are plain numbers in density-independent units.

```jsx
import { useWindowDimensions, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function Home() {
  const { width } = useWindowDimensions();
  const wide = width >= 700;
  return (
    <SafeAreaView style={{ flex: 1, flexDirection: wide ? "row" : "column" }}>
      <View style={{ flex: 1 }}>{/* list */}</View>
      {wide && <View style={{ flex: 2 }}>{/* details */}</View>}
    </SafeAreaView>
  );
}
```

`flex: 1` means "take the space that is left". `useWindowDimensions` updates when the phone turns or folds, so avoid reading the size only once.

**Safe areas** keep content clear of notches and system bars. Wrap screens in `SafeAreaView` or use the insets.

Avoid fixed heights around text. People enlarge the font in settings, and "Pay now" in another language may be twice as long. Let boxes grow.

Test on a small phone (about 360 wide), a large one, a tablet, and with the largest text size.

## Finding what breaks before users do

Make a test plan with extremes instead of a list of phones:

```
Width 320           the smallest you will meet
Width 360, font 200%     Settings > Display > Font size
Width 800           a tablet, or an open folding phone
Landscape           with the keyboard open, almost nothing is left
Long words          "Zahlungsbestätigung" for "Payment confirmation"
Long amounts        ₦125,000,000.00
Split screen        half the height, while the app is running
```

Most problems come from three habits: a fixed `height` around text, a row that cannot wrap and a position calculated once at start-up. The cures are `minHeight`, `flexWrap: "wrap"` with a `gap`, and `useWindowDimensions`.

## A grid that decides for itself

```jsx
import { FlatList, useWindowDimensions } from "react-native";

export function ProductGrid({ products, renderItem }) {
  const { width } = useWindowDimensions();
  const columns = Math.max(2, Math.floor(width / 180));
  return (
    <FlatList
      key={columns}
      data={products}
      numColumns={columns}
      renderItem={renderItem}
      keyExtractor={(p) => String(p.id)}
      columnWrapperStyle={{ gap: 12 }}
      contentContainerStyle={{ gap: 12, padding: 12 }}
    />
  );
}
```

Two columns on a phone, four on a tablet, with no list of devices. The `key` is needed because a FlatList cannot change its number of columns while it is alive.

## Try it

Take a screen you have built and go through the table above. Write down what breaks, and repair the three worst problems. Then set the largest font size on your phone and use the app for five minutes as if it were yours. Which text can you no longer read completely? How would you show an amount that must never be cut off?

? What is the default flexDirection in React Native?
+ column
- row
- grid
! On the web it is row.
? Why avoid fixed heights around text?
+ Larger font settings would cut the text off
- Fixed heights are slow
- React Native ignores them
! Many people use bigger text.
? What is a safe area?
+ The part of the screen clear of notches and system bars
- A password-protected screen
- An offline mode
! Content outside it may be covered.

# Accessibility in Mobile Apps
Both platforms include a **screen reader**: **TalkBack** on Android and **VoiceOver** on iOS. It reads the screen aloud, and people move by swiping. Your job is to give it useful information.

```jsx
<Pressable
  accessibilityRole="button"
  accessibilityLabel="Delete expense, Transport, 2,500 naira"
  accessibilityState={{ disabled: isDeleting }}
  onPress={remove}
>
  <TrashIcon />
</Pressable>
```

Without the label, an icon is read as only "button".

Other essentials:

* Contrast of at least 4.5:1 for text.
* Never use colour alone to show meaning.
* Support large text. Do not turn off `allowFontScaling`.
* Large enough touch targets.
* Announce changes, such as "Payment sent", with `AccessibilityInfo.announceForAccessibility`.
* Respect the reduced motion setting.
* Group related text so a card is read as one item.

Test it yourself. Turn on TalkBack, close your eyes and try to finish your main task. Learn how to turn it off first. Ten minutes will show you more than any checklist.

## Turning a row into one sentence

An expense row contains an icon, a title, a date, an amount and a delete button. A screen reader stops five times on every row. Combine them:

```jsx
<View
  accessible
  accessibilityLabel={`${item.title}, ${item.amount.toLocaleString()} naira, ${item.dateSpoken}`}
  accessibilityActions={[{ name: "delete", label: "Delete" }]}
  onAccessibilityAction={(e) => {
    if (e.nativeEvent.actionName === "delete") remove(item.id);
  }}
>
  <CategoryIcon name={item.category} />
  <Text>{item.title}</Text>
  <Text>₦{item.amount.toLocaleString()}</Text>
  <DeleteButton onPress={() => remove(item.id)} />
</View>
```

Now one swipe reads, "Transport, 2,500 naira, yesterday", and "Delete" is offered as an action. With 40 rows, that is 40 stops instead of 200.

A button **inside** an `accessible` group cannot be reached by itself any more. That is why the action is necessary, and why you must test it.

## Two mistakes that shut people out

* A dialog opens, and the reader stays on the page behind it. Move the focus into the dialog, and use `accessibilityViewIsModal` on iOS.
* An error appears in red and is never read out. Give it `accessibilityLiveRegion="polite"` on Android, and announce it on iOS.

## Try it

Turn on TalkBack or VoiceOver and complete the main task of your app without looking. Write down each moment when you did not know where you were. Fix the worst three. Then ask yourself who else gains: someone in bright sunlight, with one hand full, or with a broken screen? If you can, pay a person who uses a screen reader every day to test it with you.

? What does a screen reader say for an icon button with no label?
+ Only "button"
- The icon's meaning
- The file name in full
! It cannot guess what the picture means.
? What should you do about system font scaling?
+ Support it so text can grow
- Turn it off everywhere
- Fix every font at 10
! Many people cannot read small text.
? What is the best quick accessibility check?
+ Complete the main task using a screen reader
- Read the code once more
- Ask a friend if it looks nice
! It reveals missing labels and a confusing order.

# State Management (useState, useEffect)
`useState` remembers a value. `useEffect` connects your component to something **outside** React: a server, a timer, a sensor.

```jsx
useEffect(() => {
  const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
  return () => clearInterval(timer);
}, []);
```

The list at the end holds **dependencies**. `[]` runs it once when the component appears, `[id]` again when `id` changes, and with no list it runs after every render. The returned function **cleans up**. Forget it, and timers and listeners pile up.

You often do not need an effect. To calculate something from state, calculate it while rendering:

```jsx
const total = expenses.reduce((sum, e) => sum + e.amount, 0);
```

As the app grows:

* Data for one screen: `useState`.
* Shared by many screens, such as the theme or the user: **Context**, or a small store such as **Zustand**.
* Data from a server: **TanStack Query**, which handles loading, caching, retries and refreshing.
* Data that must survive closing the app: storage, such as AsyncStorage or SQLite.

## Do you need an effect at all?

```jsx
// not needed: calculate it while drawing
useEffect(() => setTotal(items.reduce((s, i) => s + i.price, 0)), [items]);

// not needed: do it where it happens
useEffect(() => { if (saved) showMessage("Saved"); }, [saved]);

// needed: something outside React
useEffect(() => {
  const sub = NetInfo.addEventListener((s) => setOnline(Boolean(s.isConnected)));
  return () => sub();
}, []);
```

Ask: "Is there a sensor, a timer, a server or a system event?" If not, there is probably a simpler way. Effects you do not need draw the screen twice and hide the reason for a change.

## Data from the server is a different kind of state

It belongs to someone else, can be out of date and is needed in several places. TanStack Query looks after it:

```jsx
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useExpenses() {
  return useQuery({ queryKey: ["expenses"], queryFn: api.listExpenses, staleTime: 30_000 });
}

export function useAddExpense() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: api.addExpense,
    onSuccess: () => client.invalidateQueries({ queryKey: ["expenses"] }),
  });
}
```

Any screen can call `useExpenses()`. They share one request and one copy, and after adding something, all of them are refreshed.

## Try it

Search one of your projects for `useEffect` and sort each into "needed" and "not needed". Remove at least one of the second kind. Then write a component that listens to something and forget the clean-up. Open and close it five times and count the messages in the log. Put the clean-up back and count again.

? What is useEffect for?
+ Connecting to things outside React
- Calculating totals from state
- Styling a component
! Values from state can be calculated while rendering.
? What does the returned function do?
+ Cleans up, for example by stopping a timer
- Draws the screen
- Sends data to a server
! Without it, timers and listeners build up.
? What suits data that comes from a server?
+ TanStack Query
- A StyleSheet
- The app icon
! It handles caching, retries and loading states.

# Async/Await in React Native
Network, storage and camera calls take time and return **promises**. `await` waits for the result without freezing the app.

```jsx
const [saving, setSaving] = useState(false);

const onSave = async () => {
  setSaving(true);
  try {
    await saveExpense(expense);
    router.back();
  } catch (error) {
    Alert.alert("Not saved", "Check your connection and try again.");
  } finally {
    setSaving(false);
  }
};
```

`finally` runs whether it worked or not, so the button is never stuck.

An effect function itself cannot be `async`. Define one inside and guard against answers that arrive too late:

```jsx
useEffect(() => {
  let active = true;
  getExpense(id).then((data) => active && setExpense(data));
  return () => { active = false; };
}, [id]);
```

Without `active`, opening item 1 and then quickly item 2 might show item 1's data if its answer arrives last. This is a **race condition**.

Run independent requests together with `Promise.all`. Remember that `await` does not make heavy *calculation* lighter; long loops still freeze the screen.

## Trying again, but sensibly

```js
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function withRetry(work, { tries = 3, firstDelay = 500 } = {}) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await work();
    } catch (error) {
      const worthRepeating = error.status === undefined || error.status >= 500;
      if (!worthRepeating || attempt === tries) throw error;
      await wait(firstDelay * 2 ** (attempt - 1));
    }
  }
}
```

It waits half a second, then one second, and then gives up. It does **not** repeat when the server said something like "404" or "422", because the same question would get the same answer. Use it for reading. For payments, use it only if the server recognises a repeated request by its id.

## Heavy work blocks the thumb

```js
for (const row of tenThousandRows) summarise(row);     // nothing responds meanwhile
```

`await` does not help here, because the work never waits for anything. Do it in portions, and let the app breathe in between:

```js
export async function inPortions(rows, work, size = 200) {
  for (let i = 0; i < rows.length; i += size) {
    rows.slice(i, i + size).forEach(work);
    await new Promise((r) => setTimeout(r, 0));
  }
}
```

Better still, let the server or SQLite do the calculation.

## Try it

Write a function that fails twice and then succeeds, and run it with `withRetry`. How long did it take in total? Make it fail with status 422 and check that it is called only once. Then create a loop that takes two seconds and scroll a list at the same time. Use `inPortions` and compare. What would you show a person while it runs?

? Why use finally to reset the saving state?
+ It runs after both success and failure
- It runs first
- It speeds up saving
! The button is always enabled again.
? What does the active flag prevent?
+ An old, late answer replacing newer data
- A slow network
- The app closing
! It ignores results that are no longer wanted.
? Does await stop a long calculation from freezing the app?
+ No, only waiting work is freed
- Yes, always
- Yes, on Android
! The JavaScript thread is still busy calculating.

# Fetching Data with Fetch/Axios
`fetch` is built in. **Axios** is a library that parses JSON for you, treats bad statuses as errors and has helpers called interceptors.

```jsx
async function getExpenses(signal) {
  const res = await fetch("https://api.example.com/expenses", {
    headers: { Authorization: `Bearer ${token}` },
    signal,
  });
  if (!res.ok) throw new Error(`Server answered ${res.status}`);
  return res.json();
}
```

The key point: `fetch` fails only when there is **no answer**. A 404 or 500 still counts as success, so always check `res.ok`.

To send data, set the method, the `Content-Type` header and a JSON body:

```jsx
await fetch(url, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ title: "Transport", amount: 2500 }),
});
```

Two traps on phones. `localhost` means the phone itself, so use your computer's address, such as `http://192.168.1.20:3000`. And plain HTTP is blocked in release builds; use HTTPS.

Mobile networks are slow and drop. Add a time limit with `AbortSignal.timeout(10000)` or your own controller, and only ask for the data you need.

## One place for all requests

```js
// api.js
const BASE = process.env.EXPO_PUBLIC_API_URL;

export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export async function api(path, { method = "GET", body, token, timeout = 10_000 } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const res = await fetch(BASE + path, {
      method,
      signal: controller.signal,
      headers: {
        Accept: "application/json",
        ...(body && { "Content-Type": "application/json" }),
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body && JSON.stringify(body),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) throw new ApiError(res.status, data?.error ?? "Something went wrong");
    return data;
  } finally {
    clearTimeout(timer);
  }
}
```

Every screen now has a time limit, the right headers and the same kind of error. When you need to send the app version with each request, you change one line.

`.catch(() => null)` matters more than it seems. When a proxy fails, it answers with an HTML page, and `res.json()` would throw a confusing message about an unexpected `<`.

## Translating errors for people

```
no answer, or time out   "No connection. Your entry is saved on this phone."
401                      sign in again, and keep what they typed
404                      "This expense no longer exists."
422                      show the message beside the field
500                      "Our mistake. Try again in a few minutes."
```

## Try it

Use `api` against a practice service. Then test five situations: no network, a slow one (use the throttling in your emulator's settings), a wrong path, a wrong token and a reply that is not JSON. What does a person see in each case? Rewrite any message that contains a number or a technical word.

? A server returns 500. What does fetch do?
+ It succeeds, with res.ok set to false
- It throws an error
- It retries by itself
! You must check res.ok.
? Why does http://localhost:3000 fail on a real phone?
+ localhost there means the phone itself
- Phones cannot use ports
- The number is too large
! Use your computer's network address.
? What does Axios do that fetch does not?
+ Treats 4xx and 5xx answers as errors
- Work without internet
- Design screens
! It also parses JSON automatically.

# Displaying Lists & Data
For more than a few rows use **FlatList**, which draws only the items near the screen. `items.map(...)` inside a `ScrollView` draws everything at once and becomes slow.

```jsx
<FlatList
  data={expenses}
  keyExtractor={(item) => String(item.id)}
  renderItem={({ item }) => <ExpenseCard {...item} />}
  ItemSeparatorComponent={Separator}
  ListEmptyComponent={<Text>No expenses yet. Add your first one.</Text>}
  refreshing={isRefreshing}
  onRefresh={reload}
  onEndReached={loadMore}
  onEndReachedThreshold={0.5}
/>
```

Use a real, lasting **key** such as the database id. Using the position causes wrong rows when items are added or removed.

`SectionList` groups rows under headings, such as expenses by day. For very long or complex lists, **FlashList** is quicker.

If scrolling is not smooth: wrap the row in `React.memo`, keep `renderItem` steady, use small images, and add `getItemLayout` when rows have one fixed height.

Never put a FlatList inside a ScrollView that scrolls the same way; it loses the benefit. Put extra content in `ListHeaderComponent`.

## Loading page after page without doubles

```jsx
import { useInfiniteQuery } from "@tanstack/react-query";
import { ActivityIndicator, FlatList } from "react-native";

export function ExpenseList({ renderItem }) {
  const q = useInfiniteQuery({
    queryKey: ["expenses"],
    queryFn: ({ pageParam }) => api.listExpenses({ after: pageParam }),
    initialPageParam: null,
    getNextPageParam: (last) => last.next ?? undefined,
  });
  const items = q.data?.pages.flatMap((p) => p.items) ?? [];

  return (
    <FlatList
      data={items}
      keyExtractor={(e) => e.id}
      renderItem={renderItem}
      onEndReached={() => {
        if (q.hasNextPage && !q.isFetchingNextPage) q.fetchNextPage();
      }}
      ListFooterComponent={q.isFetchingNextPage ? <ActivityIndicator /> : null}
    />
  );
}
```

`onEndReached` can fire several times. Without the check, the same page would be loaded twice, and you would see "two children with the same key".

## Sections by day

```js
export function byDay(expenses) {
  const days = new Map();
  for (const e of expenses) {
    const day = e.date.slice(0, 10);              // "2026-05-14"
    if (!days.has(day)) days.set(day, []);
    days.get(day).push(e);
  }
  return [...days].map(([title, data]) => ({ title, data }));
}
```

Give the result to `SectionList` as `sections`. If dates are stored in UTC, convert them to the person's time zone first, or something bought at half past midnight will appear under yesterday.

## Try it

Fill a list with 2,000 invented rows. Scroll fast on a cheap phone, first with `ScrollView` and `map`, then with `FlatList`. Compare the time to open and the memory. Next, use the position as the key, delete the first row and watch what happens to a text field or a checkbox inside the rows. Explain it in two sentences.

? Why use FlatList for long lists?
+ It draws only items near the screen
- It sorts the data
- It downloads faster
! Drawing every row at once wastes memory.
? What makes a good key?
+ The item's database id
- Its position in the list
- A random number each time
! It must stay the same for the same item.
? You need a banner above a FlatList that scrolls with it. What do you use?
+ ListHeaderComponent
- A ScrollView around the list
- Two FlatLists
! Nesting in a ScrollView removes the performance gain.

# Error Handling
Things go wrong on phones all the time: no signal, a full disk, a refused permission. Plan for four situations.

**Expected failures**: catch them where they happen, and tell people what they can do.

```jsx
if (isLoading) return <Loading />;
if (error)
  return (
    <View>
      <Text>Expenses couldn't be loaded. Check your connection.</Text>
      <Button title="Try again" onPress={reload} />
    </View>
  );
return <ExpenseList data={data} />;
```

**Being offline**: show what you have saved, with a note saying when it was updated. Queue new items and send them later. NetInfo tells you about the connection.

**Bugs in drawing**: an **error boundary** shows a fallback instead of a white screen. Expo Router lets a route export its own `ErrorBoundary`.

**Everything else**: send it to a service such as Sentry, with the app version.

Good messages say what happened and what to do next, without blame or codes. Never swallow an error with an empty `catch`. Retry automatically only when repeating is safe: reading yes, paying no, unless the server can recognise repeats.

## An error boundary that offers a way out

```jsx
// app/(app)/report.jsx
import { Pressable, Text, View } from "react-native";

export function ErrorBoundary({ error, retry }) {
  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 24, gap: 12 }}>
      <Text accessibilityRole="header">The report could not be shown</Text>
      <Text>Your expenses are safe. We have been told about the problem.</Text>
      <Pressable accessibilityRole="button" onPress={retry}>
        <Text>Try again</Text>
      </Pressable>
      {__DEV__ && <Text>{error.message}</Text>}
    </View>
  );
}
```

Expo Router uses it for this route only. The rest of the app, including the tabs, keeps working. The first question people have is whether they lost anything, so answer it.

An error boundary catches errors while **drawing**. It does not catch those in `onPress` or in a promise. Those need `try` and `catch`.

## Rehearsing bad days

```
Aeroplane mode, then open the app             old data, with its date?
Switch the network off while saving           is anything lost, or saved twice?
Set the phone's clock one day ahead           do certificates and tokens fail?
Fill the storage                              does saving a photo say so?
Take away the camera permission in Settings   does the button explain itself?
Server answers 500 for an hour                does the app keep asking every second?
```

Go through the list before each big release. It takes half an hour and finds more than most automated tests.

## Try it

Add a boundary to one route and make the screen fail on purpose. Check that the other tabs still work. Then go through the list above with your app and write down what a person would see in each case. Choose the most embarrassing one and repair it today.

? What should an error message include?
+ What happened and what to do next
- The full stack trace
- Who is to blame
! People need a way forward.
? What does an error boundary do?
+ Shows a fallback when drawing a component fails
- Fixes the bug
- Blocks the internet
! It avoids a blank screen.
? Which request is safe to retry automatically?
+ Loading a list
- A payment
- Sending money
! Repeating a read changes nothing.

# Offline-First Apps
Your users lose signal in lifts, buses and whole towns. An **offline-first** app reads from the phone and syncs with the server when it can.

```jsx
import * as SQLite from "expo-sqlite";
import * as Crypto from "expo-crypto";

const db = await SQLite.openDatabaseAsync("shop.db");
await db.runAsync(
  "INSERT INTO sales (id, item, amount, synced) VALUES (?, ?, ?, 0)",
  [Crypto.randomUUID(), "Rice", 1500]
);
```

The sale is saved at once, with a flag that says it has not been sent. Later:

* Find rows with `synced = 0`
* Send them to the server
* Mark them as synced when the server confirms

Create the id on the phone. If the app sends the same sale twice, the server sees the same id and ignores the second.

**Conflicts** need a rule. If two people edit one record, "the last change wins" is simple and can lose work. For money or stock, record events ("sold 2") rather than totals ("8 left"), then add them up.

Tell people what is happening: "Saved on this phone. 3 waiting to send." Do not show an error for being offline; it is normal.

Test it in aeroplane mode, not only on office Wi-Fi.

## The outbox

Every change is saved together with a note that it still has to be sent. A small function empties this **outbox**:

```js
let syncing = false;

export async function sync(db, send) {
  if (syncing) return { skipped: true };
  syncing = true;
  try {
    const rows = await db.getAllAsync("SELECT * FROM sales WHERE synced = 0 ORDER BY created_at LIMIT 50");
    let sent = 0;
    for (const row of rows) {
      try {
        await send(row);
      } catch (error) {
        if (error.status >= 400 && error.status < 500) {
          await db.runAsync("UPDATE sales SET synced = -1, problem = ? WHERE id = ?", [error.message, row.id]);
          continue;                     // this one is wrong; the others can still go
        }
        break;                          // no network: try again later
      }
      await db.runAsync("UPDATE sales SET synced = 1 WHERE id = ?", [row.id]);
      sent++;
    }
    return { sent };
  } finally {
    syncing = false;
  }
}
```

Three decisions are hidden in here. One sync at a time. A refused sale does not block those behind it, but is marked, so that a person can look at it. A missing network stops the round quietly.

Call it when the app opens, when the connection returns and after each sale.

## When two phones change one thing

Musa sets the price of rice to 1,500 while offline. Ada sets it to 1,600. Later, both send. Keep the time and the author of each change, let the server decide by a clear rule and **tell the person who lost**: "Ada changed this price at 14:02." Work that disappears silently destroys trust.

## Try it

Build a small sales list with SQLite and the function above. Let `send` be an invented function that you can switch between "works", "no network" and "refused". Record five sales offline, go online and check that each arrives exactly once. Then close the app in the middle of a sync. What happens when you open it again, and why is that all right?

? Where does an offline-first app read from first?
+ The phone's own storage
- The server
- The app store
! The screen works with or without signal.
? Why create the id on the phone?
+ So a repeated upload can be recognised
- Servers cannot count
- To save battery
! The same id means the same sale.
? Two phones sell the same product offline. What is safest to sync?
+ Each sale as an event
- Only the final stock number
- Nothing
! Events can be added up; totals overwrite each other.

# Permissions API
Sensitive features, such as camera, location, contacts and notifications, need the person's **permission** while the app is running. You must also **declare** them in the app's configuration, with a reason that iOS shows in the dialog.

```json
{
  "expo": {
    "plugins": [
      ["expo-camera", {
        "cameraPermission": "Evolve uses the camera to add photos of receipts."
      }]
    ]
  }
}
```

A permission can be: not asked yet, granted, denied but can be asked again, or denied for good. In the last case the system dialog no longer appears, and only Settings can change it:

```jsx
const { granted, canAskAgain } = await Camera.requestCameraPermissionsAsync();
if (!granted && !canAskAgain) {
  Alert.alert("Camera is off", "You can turn it on in Settings.", [
    { text: "Not now" },
    { text: "Open Settings", onPress: Linking.openSettings },
  ]);
}
```

Good manners, which stores also check:

* Ask for the least you need.
* Ask at the moment of use.
* Explain why in plain words.
* Keep working if refused.
* Check each time, since people can change their mind in Settings.

Vague reasons such as "needed for the app to work" are a common cause of rejection.

## Explaining first, asking second

The system's question can be asked only once or twice, so do not waste it. Show your own explanation first:

```jsx
import { Alert, Linking } from "react-native";
import * as Location from "expo-location";

export async function askForLocation() {
  const now = await Location.getForegroundPermissionsAsync();
  if (now.granted) return true;

  if (!now.canAskAgain) {
    Alert.alert("Location is off", "Turn it on in Settings, or type your town instead.", [
      { text: "Type my town" },
      { text: "Open Settings", onPress: () => Linking.openSettings() },
    ]);
    return false;
  }

  const agreed = await new Promise((resolve) =>
    Alert.alert("Find shops near you?", "We use your location only while you look at this list.", [
      { text: "Not now", onPress: () => resolve(false) },
      { text: "Continue", onPress: () => resolve(true) },
    ], { cancelable: false }));
  if (!agreed) return false;

  return (await Location.requestForegroundPermissionsAsync()).granted;
}
```

If somebody says "Not now" to **your** question, you can ask again another day. If they refuse the **system's**, that may be final. On iOS, the store expects that your own message leads on to the system's question and does not pretend to be it.

## Fewer is better

For each permission, write what fails without it. "Contacts, to invite friends" can usually be replaced by the system's share sheet, which needs no permission. "All photos" can be replaced by the picker. Each one you drop is a question less, a risk less and an entry less in the store's form.

## Try it

List every permission in your `app.json`, including those that libraries add (`npx expo config --type introspect` shows them). Remove what you cannot explain. Then test one permission in four states: never asked, allowed, refused once and refused for good. Does the app remain useful in each? Write the sentence that iOS will show, with the benefit in it.

? The person has denied a permission for good. What can you do?
+ Offer to open Settings
- Show the system dialog again
- Close the app
! The dialog no longer appears.
? Which reason would Apple prefer?
+ Uses the camera to add photos of receipts
- Needed for the app to work
- Please allow
! It is specific and honest.
? Why check permission each time you use the feature?
+ People can change it in Settings at any time
- It resets every hour
- It speeds up the camera
! A past yes may no longer be true.

# Accessing Camera & Media Library
With Expo, **expo-image-picker** lets people take or choose a photo using the system's own screens. **expo-camera** gives a camera view inside your app, for scanning codes for example.

```jsx
import * as ImagePicker from "expo-image-picker";

async function takeReceiptPhoto() {
  const { granted } = await ImagePicker.requestCameraPermissionsAsync();
  if (!granted) return null; // the app still works without a photo

  const result = await ImagePicker.launchCameraAsync({ quality: 0.6 });
  return result.canceled ? null : result.assets[0].uri;
}
```

Three points matter:

* People may **refuse** or **cancel**. Both are normal, not errors.
* Choosing from the library with the system picker needs no permission in most cases, so do not ask for access to every photo.
* The result is a **temporary file**. Copy it to your app's own folder if you need it later.

Photos are large, often several megabytes. Resize them before upload with expo-image-manipulator; 1,200 pixels wide is plenty for a receipt. Remember that photos may contain the **location** where they were taken. Remove it if others will see them.

Test on a real phone; simulators have no real camera.

## From photo to upload

A photo from a modern phone may be 4000 pixels wide and 5 MB in size. For a receipt, that is a waste of your user's data:

```jsx
import * as ImagePicker from "expo-image-picker";
import { ImageManipulator, SaveFormat } from "expo-image-manipulator";

export async function pickReceipt() {
  const picked = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ["images"], quality: 1 });
  if (picked.canceled) return null;

  const image = await ImageManipulator.manipulate(picked.assets[0].uri)
    .resize({ width: 1200 })
    .renderAsync();
  return image.saveAsync({ format: SaveFormat.JPEG, compress: 0.7 });   // { uri, width, height }
}

export async function upload(uri, url, token) {
  const form = new FormData();
  form.append("photo", { uri, name: "receipt.jpg", type: "image/jpeg" });
  const res = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: form,
  });
  if (!res.ok) throw new Error(`Upload failed: ${res.status}`);
  return res.json();
}
```

Do **not** set `Content-Type` yourself when sending a form. `fetch` has to add a separator to it, and your own header would remove that.

Saving a new copy normally drops the location information as well. Check it with a photo taken outdoors before you promise it.

## The user's view

Show the picture immediately from the phone, with "Uploading..." over it. If it fails, keep it and offer "Try again". Nobody should have to photograph a receipt twice, especially one they have already thrown away.

## Try it

Build a screen that takes a photo, shrinks it and shows both sizes in kilobytes. Try widths of 800, 1,200 and 2,000: which is the smallest at which you can still read the receipt? Then refuse the camera permission, cancel in the middle and turn off the network during the upload. Does each lead somewhere sensible?

? What should happen when someone cancels the camera?
+ The app carries on normally
- It shows an error
- It closes
! Cancelling is an ordinary choice.
? Why resize a photo before uploading?
+ To save time and data
- To change its colours
- Uploads must be square
! Phone photos are often several megabytes.
? What hidden information may a photo contain?
+ Where it was taken
- The owner's password
- Your source code
! Strip location data before sharing publicly.

# Geolocation & Maps
**expo-location** gives the device's position. **react-native-maps** shows a map using Apple or Google Maps.

```jsx
import * as Location from "expo-location";

const { granted } = await Location.requestForegroundPermissionsAsync();
if (granted) {
  const { coords } = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Balanced,
  });
  setPlace({ latitude: coords.latitude, longitude: coords.longitude });
}
```

Ask only when needed, such as when someone taps "Shops near me". Always have another way: let them type a town.

**Accuracy** costs battery. Balanced, about 100 metres, is enough for nearby shops. Highest accuracy is for turn-by-turn directions. People can choose to share only an approximate position, so do not assume it is exact.

**Background** location, when the app is closed, needs separate permission and a strong reason, and the stores examine it carefully. Avoid it unless it is the main purpose, as with deliveries.

Android maps need a Google API key. Limit the key to your app and set a spending alert.

Location is sensitive: it can show where someone lives or worships. Collect little, do not store history you do not need, and say what you use it for.

## Shops near me, nearest first

```js
export function distanceKm(a, b) {
  const rad = (deg) => (deg * Math.PI) / 180;
  const dLat = rad(b.latitude - a.latitude);
  const dLon = rad(b.longitude - a.longitude);
  const h = Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.latitude)) * Math.cos(rad(b.latitude)) * Math.sin(dLon / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

export const nearest = (here, shops) =>
  shops
    .map((s) => ({ ...s, km: distanceKm(here, s) }))
    .sort((x, y) => x.km - y.km);
```

This is the distance as a bird flies. In Lagos, two places 3 km apart across the lagoon may be an hour apart by road. Say "3 km away" and not "10 minutes", unless you ask a routing service.

With 50 shops, calculate it on the phone. With 50,000, ask the server, which can use a proper index for places.

## Asking for only as much as you need

```
"Shops in your town"         approximate position is enough
"Shops near me"              Balanced accuracy, once
"Follow my delivery"         updates while the screen is open
"Record my run, screen off"  background permission, and a visible notice
```

The first position can take several seconds, especially indoors. `getLastKnownPositionAsync()` often gives an immediate answer to begin with. Replace it when the better one arrives, and always set a time limit after which people can type a place.

## Try it

Test `distanceKm` with two cities whose distance you can look up. Then build the list with six shops, in three states: location allowed, refused and very slow. Walk around the block and see how much the position moves while you stand still. What does that tell you about features such as "you have arrived"?

? When should you ask for location?
+ When the person uses a feature that needs it
- As soon as the app opens
- Never explain it
! People agree more often when the reason is clear.
? What is the cost of the highest accuracy?
+ It uses more battery
- It costs money per metre
- It turns off the screen
! Choose the lowest accuracy that works.
? What should you offer someone who refuses location?
+ A way to type a town or address
- A blank screen
- Repeated requests
! The feature should still be useful.

# Push Notifications
A **push notification** reaches people when the app is closed. The route is: your server → a push service → the phone. Apple's service is **APNs**, Google's is **FCM**, and Expo offers one that speaks to both.

* The app asks permission.
* It gets a **push token**, an address for this app on this device.
* It sends the token to your server.
* Your server sends messages to that token.

```jsx
const { granted } = await Notifications.requestPermissionsAsync();
if (granted) {
  const { data: token } = await Notifications.getExpoPushTokenAsync({ projectId });
  await api.saveToken(token);
}
```

**Local** notifications need no server: "Remind me at 8 p.m. to record today's spending."

Permission is precious. If people refuse, you may not get another chance, so first explain the benefit, then ask at a sensible moment.

Send what is useful and expected: "Your order arrives at 3 p.m." Let people choose types, respect night hours, and open the right screen on tap. Never put private details in the text, since it shows on a locked screen.

Remove tokens the service says are no longer valid. Push needs a real device and a development build to test properly.

## The part on the server

```js
export async function sendPush(messages) {
  const gone = [];
  for (let i = 0; i < messages.length; i += 100) {          // at most 100 at a time
    const portion = messages.slice(i, i + 100);
    const res = await fetch("https://exp.host/--/api/v2/push/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(portion),
    });
    if (!res.ok) throw new Error(`Push service answered ${res.status}`);
    const { data } = await res.json();
    data.forEach((ticket, n) => {
      if (ticket.details?.error === "DeviceNotRegistered") gone.push(portion[n].to);
    });
  }
  return gone;                                             // delete these tokens
}

const message = {
  to: "ExponentPushToken[xxxxxxxx]",
  title: "Your order arrives at 3 p.m.",
  body: "Tap to see where it is.",
  data: { url: "/orders/42" },
};
```

An accepted message is only **accepted**. Whether it was delivered is in the "receipt", which you can ask for later. Some phones hold messages back to save battery, so never use a notification for something that must not be missed.

## Opening the right screen

```jsx
useEffect(() => {
  const sub = Notifications.addNotificationResponseReceivedListener((r) => {
    const url = r.notification.request.content.data?.url;
    if (typeof url === "string" && url.startsWith("/orders/")) router.push(url);
  });
  return () => sub.remove();
}, []);
```

Check the address before using it. Also handle the case in which the app was closed when somebody tapped: `getLastNotificationResponse()` tells you.

## Try it

Write five notifications for an app of yours. For each, ask: would I be glad to receive this at work? Delete those that fail. Schedule a **local** one for a minute from now and test it with the app open, in the background and closed. Then write the screen that explains why you want permission, and decide at which moment it appears.

? What is a push token?
+ An address for your app on one device
- A user's password
- A type of payment
! Your server sends messages to it.
? When is the best time to ask for permission?
+ After explaining the benefit, at a relevant moment
- The second the app first opens
- At midnight
! A refusal is hard to undo.
? What should not appear in a notification?
+ Private details
- The app's name
- A delivery time
! Anyone can see a locked screen.

# Handling User Data Securely
Assume a phone may be lost, shared or examined.

**Where to keep things**:

* **expo-secure-store**: login tokens and other small secrets. It uses the iOS Keychain and Android Keystore.
* **AsyncStorage** and SQLite: ordinary data. These are **not encrypted**.
* **Your server**: anything that must stay secret from users.

```jsx
import * as SecureStore from "expo-secure-store";
await SecureStore.setItemAsync("token", token);
```

An installed app can be opened up and read. So **never put secret API keys in the app**, even in environment variables; names beginning with `EXPO_PUBLIC_` are built into it. Call your own server, which holds the key.

Also:

* Use HTTPS for everything.
* Check permissions on the **server**; a changed app can send anything.
* Do not log personal data.
* Offer a fingerprint or face check for sensitive screens.
* Clear stored data at sign-out.

Collect as little as possible. Privacy laws such as Nigeria's NDPA and the EU's GDPR give people the right to see and delete their data. Both stores require a way to delete an account from inside the app.

## What somebody can read in your app

Anyone can download an Android app from the store and open it. Try it with your own:

```bash
npx expo export --platform android
grep -rhoE "https?://[a-zA-Z0-9./_-]+" dist | sort -u | head -30
grep -rlE "sk_live|secret|password" dist
```

You will find your server addresses, which is fine, and perhaps something that is not. Release builds use compiled code, but the texts in it can still be read. Treat everything inside the app as published.

So the app asks **your** server, and the server, which holds the key, asks the payment provider.

## Signing out completely

```js
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";

export async function signOut({ api, queryClient, db }) {
  await api.post("/logout").catch(() => {});          // cancel the token on the server
  await SecureStore.deleteItemAsync("token");
  await AsyncStorage.clear();
  await db.execAsync("DELETE FROM sales WHERE synced = 1");
  queryClient.clear();
}
```

Phones are shared in many families. If the next person sees the previous one's list for half a second, that is a leak. Notice the condition in the SQL line: what has not been sent yet would be lost, so warn the person before signing out.

## Try it

Search the exported files of an app of yours as shown above. Write down all the personal data it stores on the phone, where, and until when. Remove one item that you do not need. Then sign out and look through the storage with the developer tools. Is anything left? Finally, find out how a user can delete their account. If it takes more than three taps, improve it.

? Where should a login token be stored?
+ In SecureStore
- In AsyncStorage
- In the app's source code
! SecureStore uses the system's protected storage.
? Can a secret API key be safe inside an app?
+ No, installed apps can be read
- Yes, in an environment variable
- Yes, if it is long
! Keep it on your server.
? Where must access rules be enforced?
+ On the server
- In the app's buttons
- In the store listing
! A modified app can skip its own checks.

# On-Device AI
Phones can now run small AI models themselves. The data stays on the phone, it works without a network and each use costs you nothing.

What works well: reading text from a photo, spotting objects, turning speech into text, translating short phrases, suggesting replies, summarising a note.

Your options:

* **Built into the system.** Apple and Google offer models on recent phones. There is nothing to download, but older phones miss out
* **Ready-made kits** such as Google's ML Kit, for text recognition, barcodes and faces
* **Your own model**, in a format such as LiteRT (formerly TensorFlow Lite), Core ML or ExecuTorch

The limits are real. A model can add hundreds of megabytes, heats the phone, drains the battery and is weaker than a large one in the cloud. Many people use older Android phones with little memory, so test on one.

A sensible pattern: try the phone first, use a server if the phone can't, and always leave a way to do it by hand.

Say where the work happens. "Your photo stays on this phone" is a feature people care about. Only say it if it is true.

## Reading a receipt on the phone

Text recognition is a good first project, because it is free, quick and private. A library gives you the lines. Your part is to find the total:

```js
export function findTotal(lines) {
  const money = /(?:₦|N|NGN)?\s*(\d{1,3}(?:,\d{3})+|\d+)(?:\.(\d{2}))?/i;
  const read = (text) => {
    const m = text.match(money);
    return m ? Number(m[1].replaceAll(",", "")) + Number(m[2] ?? 0) / 100 : null;
  };
  const labelled = lines.filter((l) => /\btotal\b/i.test(l) && !/sub\s*-?total/i.test(l));
  for (const line of labelled.reverse()) {          // the last one is usually the final total
    const value = read(line.replace(/.*total/i, ""));
    if (value !== null) return { value, sure: true };
  }
  const all = lines.map(read).filter((v) => v !== null);
  return all.length ? { value: Math.max(...all), sure: false } : null;
}
```

If it is not sure, the app fills in the amount and marks it: "Is this right?" The person always has the last word. A wrong amount that is saved silently is worse than an empty field.

## Is it worth it?

Measure on the cheapest phone you support: the time per photo, how much larger the app becomes, and how many of 50 real receipts it reads correctly. If it takes six seconds and is right in half of the cases, typing four digits is better, and no amount of enthusiasm will change that.

## Try it

Collect the text of ten receipts, or type them as lists of lines, and test `findTotal`. Include one with a subtotal, one with change given and one without the word "total". How many are correct? Improve one rule. Then decide what the app should do on a phone that does not support the feature, and write the sentence that tells people where their photo goes.

? What is a benefit of running a model on the phone?
+ Data stays on the device and it works offline
- It is always more accurate
- It uses no battery
! It is private and quick, but smaller models are weaker.
? What should you test with?
+ An older phone with little memory
- Only the newest phone
- A desktop screen
! Many of your users have one.
? The phone cannot run the model. What should the app do?
+ Use a server or let the user do it by hand
- Close
- Show nothing
! Plan for phones that can't.

# Debugging Tools (React Native Debugger, Flipper)
Tools change fast here. **Flipper** and the separate **React Native Debugger** app were common for years, and you will see them in older tutorials, but neither is recommended for new React Native versions. Today use the built-in **React Native DevTools**: press `j` in the terminal where Expo is running.

It gives you:

* **Console**: logs and quick commands.
* **Sources**: breakpoints, to stop the code and look at values.
* **Network**: requests and answers, in recent versions.
* **Components** and **Profiler** from React.

Press `m`, or shake the phone, for the developer menu.

A method that works:

* **Reproduce** it every time. Note the exact steps.
* **Read** the whole message. The first line in *your* files is usually the place.
* **Narrow** it. Remove half; is it still there?
* **Guess** one cause, **test** it, repeat.

For native crashes, use `npx react-native log-android` or Logcat in Android Studio, and Console or Xcode on a Mac.

If only the release build fails, think about missing environment variables, plain HTTP being blocked, or code removed by shrinking.

## Following one bug to its cause

"Sometimes the total is wrong." Turn *sometimes* into *always*:

1. **Collect**: when did it happen? Three people say that it was after deleting something.
2. **Reproduce**: add 3, delete the middle one, total wrong. Every time. You have won half the battle.
3. **Look**: in Components, choose the screen. The state holds two expenses, but `total` still counts three.
4. **Ask**: where does `total` come from? Its own state, which is updated in `add` and not in `remove`.
5. **Repair**: calculate it from the list and delete the extra state.
6. **Protect**: write a test that adds three, deletes one and checks the total.

Without step 2, people change something, the problem seems to be gone, and it returns on Friday.

## Better than twenty logs

```js
console.log("before save", JSON.stringify(expense));     // a value, at this moment
console.table(expenses.slice(0, 5));                      // a table
console.trace("who calls reload?");                       // the way here
if (expense.amount < 0) debugger;                         // stop only when it is strange
```

Logging an object shows it as it is when you **open** it, which may be later. With `JSON.stringify`, you see it as it was at that line.

Remove the logs afterwards. In release builds, they cost time and may write private data to the phone's log.

## Try it

Take a small app and ask a friend to hide one bug in it. Find it, using the six steps, and write down what you believed at each point. How many of your guesses were wrong? Then set a breakpoint that stops only in a certain case. Finally, build a release version and look at its log on a cable. Does it say more than it should?

? What should you use to debug a new React Native project?
+ React Native DevTools
- Flipper
- A spreadsheet
! It is built in and replaces the older tools.
? What does a breakpoint do?
+ Pauses the code so you can inspect values
- Ends the app
- Deletes a line
! You can then step through line by line.
? What is the first step in fixing a bug?
+ Finding steps that reproduce it every time
- Rewriting the screen
- Updating every library
! Without that you cannot tell if it is fixed.

# Unit Testing with Jest
A **unit test** checks one small piece of code by itself. **Jest** runs the tests, and `jest-expo` sets it up for Expo.

```js
// total.js
export const total = (items) => items.reduce((sum, i) => sum + i.amount, 0);

// total.test.js
import { total } from "./total";

test("adds all amounts", () => {
  expect(total([{ amount: 500 }, { amount: 1500 }])).toBe(2000);
});

test("is 0 for an empty list", () => {
  expect(total([])).toBe(0);
});
```

For components, **React Native Testing Library** tests what the person sees and does:

```jsx
test("shows an error for an empty amount", async () => {
  render(<ExpenseForm onSave={jest.fn()} />);
  fireEvent.press(screen.getByText("Save"));
  expect(await screen.findByText("Enter an amount above 0")).toBeTruthy();
});
```

Test behaviour, not inner details. A test that breaks whenever you rename a variable costs more than it gives.

Best value: calculations, date and money rules, and every bug you fix (write the failing test first). Think of the edges: zero, negative, very large, empty, missing.

Use **mocks** for the network and camera, but sparingly. If everything is fake, the test proves little.

## Choosing cases that find mistakes

```js
import { parseNaira } from "./parseNaira";

test.each([
  ["2500", 250_000],
  ["2,500", 250_000],
  ["₦ 2 500", 250_000],
  ["0.1", 10],
  ["19.99", 1999],
])("reads %s", (text, kobo) => {
  expect(parseNaira(text)).toBe(kobo);
});

test.each(["", "0", "-5", "1.234", "12.5.1", "abc", "99999999999"])("refuses %p", (text) => {
  expect(parseNaira(text)).toBeNull();
});
```

Twelve cases in a few lines. "19.99" is there on purpose: `19.99 * 100` is 1998.9999999999998 in JavaScript, and without rounding you would lose a kobo. That is the kind of case a test is for.

## Time and chance

Code that uses today's date passes today and fails on the first of the month. Set the clock:

```js
beforeEach(() => jest.useFakeTimers().setSystemTime(new Date("2026-03-31T10:00:00Z")));
afterEach(() => jest.useRealTimers());

test("last month of 31 March is February", () => {
  expect(lastMonth()).toEqual({ from: "2026-02-01", to: "2026-02-28" });
});
```

31 March is a good day to choose. Simple code that takes "the same day one month earlier" arrives at 31 February, which JavaScript turns into 3 March.

## Try it

Choose a function with money or dates from a project and write a table of at least ten cases, half of them unpleasant. Break the function in three small ways: `>` for `>=`, a removed `round`, a forgotten empty list. Does a test fail each time? Then write a test for the last bug you fixed, and check that it fails with the old code.

? What does a unit test check?
+ One small piece of code by itself
- The whole app on a phone
- The store page
! It is quick and points to the exact problem.
? What should component tests focus on?
+ What the person sees and does
- Names of variables
- The number of lines
! Then you can improve the code without breaking tests.
? You fix a bug. What test should you add?
+ One that fails without the fix
- None
- One for another screen
! It stops the bug from returning.

# UI Testing with Detox
**End-to-end (E2E)** tests use the real app like a person: tap, type, scroll, check. **Detox** does this for React Native and waits for the app to be idle, which avoids many random failures.

```js
describe("Adding an expense", () => {
  beforeAll(async () => await device.launchApp({ newInstance: true }));

  it("shows the new expense in the list", async () => {
    await element(by.id("add-button")).tap();
    await element(by.id("amount-input")).typeText("2500");
    await element(by.id("save-button")).tap();
    await expect(element(by.text("₦2,500"))).toBeVisible();
  });
});
```

Elements are found by `testID`: `<Pressable testID="add-button">`.

**Maestro** is a popular alternative with simple YAML files and much less setup.

E2E tests are slow and need care, so keep a few for the journeys you cannot afford to break: sign up, sign in, pay. The usual balance is a **pyramid**: many unit tests, some component tests, few E2E.

Start each test from a known state, use a test server, and never depend on another test having run first. Run them on every pull request or each night. Fix a **flaky** test at once, or people will ignore the results.

## The same journey in Maestro

```yaml
# add-expense.yaml
appId: com.kora.expenses
---
- launchApp:
    clearState: true
- tapOn: "Add expense"
- tapOn:
    id: "amount-input"
- inputText: "2500"
- tapOn: "Save"
- assertVisible: "₦2,500"
- takeScreenshot: after-saving
```

```bash
maestro test add-expense.yaml
```

`clearState` begins with an empty app each time, so that yesterday's data cannot help or disturb. Notice that the test looks for **words a person sees**. If a colleague renames a component, the test still passes. If somebody removes the button, it fails, as it should.

## Which journeys deserve one?

Ask: "If this were broken on Saturday evening, would somebody call me?"

* Open the app and sign in: yes.
* Record an expense and see it in the list: yes.
* Pay: yes, with a test card.
* Change the colour of a category: no. A component test is enough.

Five good journeys that take four minutes are better than sixty that take an hour and fail at random. Prepare data through your API and not through the screens: if each test has to create ten expenses by typing, it is slow and breaks for the wrong reasons.

## Try it

Write one test for the most important journey of your app and run it ten times. Did it pass ten times? If not, find out what it was waiting for. Then break the app in three ways: hide a button, change a text and let the server return an error. Which does the test notice? Run it on the cheapest phone you have and compare the time.

? What does an end-to-end test do?
+ Uses the app as a real person would
- Checks one function
- Measures the file size
! It covers screens, navigation and data together.
? Why keep only a few E2E tests?
+ They are slow and need more care
- They are not allowed
- They find nothing
! Use them for the most important journeys.
? How does Detox find an element reliably?
+ By its testID
- By its colour
- By guessing
! It stays the same when text or design changes.

# Error Tracking & Crash Reporting
Most people never report a crash; they just delete the app. **Crash reporting** tells you automatically.

**Sentry** and **Firebase Crashlytics** are the common choices. Sentry works well with Expo:

```jsx
import * as Sentry from "@sentry/react-native";

Sentry.init({ dsn: process.env.EXPO_PUBLIC_SENTRY_DSN });
export default Sentry.wrap(App);
```

Each report shows the error, device, system, app version and **breadcrumbs**: what happened just before.

Release code is squeezed into unreadable names. Upload **source maps** with each build, so reports show your real files and lines. The Sentry plugin does this with EAS.

Working with reports:

* Watch the **crash-free users** rate; many teams aim for over 99.5 percent.
* Sort by the number of people affected, not the number of events.
* Look for patterns: one phone, one version, one country?
* Mark an issue fixed in a version, so you are told if it comes back.
* Set an alert for a jump after a release.

Do not send personal data. Remove names, tokens and form contents before a report leaves the phone, and mention the service in your privacy policy.

## Reading a report

```
TypeError: Cannot read property 'amount' of undefined
  at ReportScreen (app/(app)/report.jsx:41)
Users 214     Events 1,903     Version 1.6.0 only
Android 100%  First seen: 12 minutes after the release
Breadcrumbs:  opened app > tapped "Report" > filter "This week"
```

Before opening the code, you already know a lot: it is new in 1.6.0, it needs an empty week, and about nine attempts per person show that people keep trying. In line 41, the program takes the largest expense of an empty list. A guard, a test for the empty list, an over-the-air update, and the graph falls within the hour.

Compare it with "Script error, 1 user, Android 8, once in March". Leave that one alone.

## Sending little, and nothing private

```js
Sentry.init({
  dsn: process.env.EXPO_PUBLIC_SENTRY_DSN,
  enabled: !__DEV__,
  sendDefaultPii: false,
  beforeSend(event) {
    if (event.user) event.user = { id: event.user.id };       // no email, no IP address
    if (event.request) delete event.request.data;
    return event;
  },
});
```

`enabled: !__DEV__` keeps your own experiments out of the numbers. Also mark errors you handled on purpose: "no network" is not a bug, and would bury the real ones.

## Try it

Add crash reporting to an app and cause an error in a **release** build. Does the report show your file and line? If you see something like `index.android.bundle:1:48211`, the source maps are missing. Then check the event for personal data. Finally, write the rule by which your team decides what is repaired today, this week or never.

? Why upload source maps?
+ So reports show your real files and lines
- To make the app smaller
- To show maps to users
! Release code is otherwise unreadable.
? Which crash should you usually fix first?
+ The one affecting the most people
- The newest one
- The one with the longest name
! Impact matters more than the count of events.
? What are breadcrumbs in a report?
+ Events that happened just before the error
- Small files left on the phone
- A menu type
! They help you reproduce the problem.

# Performance Profiling Tools
Measure before you fix. Guessing wastes days.

A phone redraws 60 times a second or more, so each frame has about 16 milliseconds. Miss that and people see **jank**, small jerks.

React Native has two main threads. The **JavaScript thread** runs your code; the **UI thread** draws. The **performance monitor**, in the developer menu, shows the frame rate of both. If JavaScript drops, your code is doing too much. If UI drops, look at large images, shadows or too many layers.

Tools:

* **React DevTools Profiler**: which components were drawn, why and how long they took.
* **React Native DevTools**: open it with `j` in the terminal.
* **Android Studio Profiler** and **Xcode Instruments**: memory, processor, battery, network.

Always measure a **release** build on a **low-cost phone**. Development mode is far slower, and your own phone is probably faster than your users'.

Track what people feel: time to open, time until the list appears, smooth scrolling. Write down the number, change one thing, measure again. Keep the change only if it helped.

## One slow list, measured

```
Phone     a cheap Android with 3 GB of memory, release build
Task      open the list with 500 expenses
Before    2.9 s, and scrolling at about 22 frames a second
Profiler  every row is drawn again when the filter opens: 500 x 4 ms
Change 1  memo for the row, steady renderItem       1.4 s, 48 fps
Change 2  dates formatted once, not in each row     0.8 s, 58 fps
Change 3  smaller pictures                          0.8 s, 58 fps -> undone
```

(The figures are invented, but typical.) Three points are worth copying: the same task on the same phone each time, one change at a time, and the courage to undo what did not help. Change 3 sounded sensible and did nothing here, because the pictures were already small.

## A row that is drawn only when it must be

```jsx
import { memo, useCallback } from "react";

const Row = memo(function Row({ id, title, amount, onOpen }) {
  return (
    <Pressable onPress={() => onOpen(id)}>
      <Text>{title}</Text>
      <Text>{amount}</Text>
    </Pressable>
  );
});

function List({ items }) {
  const open = useCallback((id) => router.push(`/expenses/${id}`), []);
  const renderItem = useCallback(({ item }) => <Row {...item} onOpen={open} />, [open]);
  return <FlatList data={items} renderItem={renderItem} keyExtractor={(i) => i.id} />;
}
```

`memo` helps only if the props really stay the same. A new function in each drawing would make it useless. Newer projects can turn on the React Compiler, which does much of this for you. Measure first, in either case.

## Try it

Choose the slowest screen of an app and write a table like the one above, with a real cheap phone and a release build. Use the Profiler to find the component that is drawn most often. Make one change, measure again and continue until people would no longer notice. How large was the difference between development and release mode?

? What is a frame's time limit at 60 frames a second?
+ About 16 milliseconds
- About 1 second
- About 500 milliseconds
! 1,000 divided by 60 is about 16.7.
? Why not judge speed in development mode?
+ It is much slower than a release build
- It has no colours
- It hides crashes
! It carries extra checks and tools.
? The JavaScript thread's frame rate drops while scrolling. Where do you look?
+ At the work your own code does
- At the phone's case
- At the store page
! Heavy drawing would show on the UI thread.

# Optimizing Images & Assets
Images are usually the largest part of an app and the main cause of slow, memory-hungry screens.

**Memory** depends on dimensions, not file size. A 4000 x 3000 photo needs about 48 MB once opened (4 bytes per pixel), even if the file is 2 MB. Showing it at 100 x 75 wastes nearly all of that.

So:

* Ask the server for the **size you need**: `?w=300`.
* Use **WebP**, usually much smaller than JPEG or PNG at similar quality.
* Use **expo-image**, which caches, supports modern formats and shows a placeholder:

```jsx
import { Image } from "expo-image";

<Image
  source={{ uri: photo.url }}
  placeholder={{ blurhash: photo.blurhash }}
  contentFit="cover"
  style={{ width: 96, height: 96 }}
/>
```

* Always give a width and height, so the layout does not jump.
* Use vectors (`react-native-svg`) or an icon font for icons.
* For pictures inside the app, supply `logo.png`, `logo@2x.png` and `logo@3x.png`.

Load only the font weights you use. Compress sounds and videos, and stream long ones instead of including them.

## Doing the sum for one screen

A product list shows 20 pictures at 100 x 100 points on a phone with three pixels per point. So each needs 300 x 300 pixels.

```js
const megabytes = (w, h) => (w * h * 4) / 1e6;

console.log("originals:", (20 * megabytes(3000, 3000)).toFixed(0), "MB in memory");   // 720
console.log("300 x 300:", (20 * megabytes(300, 300)).toFixed(1), "MB in memory");     // 7.2
```

A hundred times less, and no visible difference. The first version makes a cheap phone close the app. The second scrolls smoothly.

Ask for the right size, with the density of the screen in mind:

```jsx
import { PixelRatio } from "react-native";

export function sized(url, points) {
  const px = PixelRatio.getPixelSizeForLayoutSize(points);
  const step = Math.ceil(px / 100) * 100;             // 300, 400, 500: fewer versions to store
  return `${url}?w=${step}&format=webp`;
}
```

Rounding to steps means that the server and its cache keep five versions and not two hundred. The names `w` and `format` depend on your image service.

## Fonts and forgotten files

Four weights of a font with many alphabets can easily be 1 MB or more. Two weights are usually enough. Look through `assets/` once in a while: old logos and example pictures from the template travel with every download.

## Try it

Find the largest picture in an app and calculate the memory it needs when opened. Then calculate what it would need at the size at which it is shown. Repair the worst three. Compare the size of the app and the smoothness of a list before and after. Could someone on a 3G connection tell the difference?

? What decides how much memory an open image uses?
+ Its width and height in pixels
- Its file size
- Its file name
! It is unpacked to about 4 bytes per pixel.
? Why set width and height on images?
+ The layout does not jump when they load
- It is required by law
- Images become smaller files
! Space is reserved in advance.
? What is the best way to show many small thumbnails?
+ Request small versions from the server
- Load full photos and shrink them
- Use video
! It saves data and memory.

# Memory Management
JavaScript frees memory by itself when nothing refers to it any more. A **memory leak** happens when something keeps a reference by accident. The app slows down and the system may end it.

The usual causes in React Native:

* **Listeners not removed**, such as AppState, keyboard or location
* **Timers not cleared**
* **Growing lists** or caches held in global variables
* **Large images** kept in memory

The cure for the first two is cleaning up:

```jsx
useEffect(() => {
  let sub;
  let cancelled = false;
  Location.watchPositionAsync({ distanceInterval: 50 }, setPlace).then((s) => {
    if (cancelled) s.remove();
    else sub = s;
  });
  return () => {
    cancelled = true;
    sub?.remove();
  };
}, []);
```

Notice the second case: if the screen closes before the watcher is ready, it is still removed.

To check, open and close a screen 20 times while watching memory in Android Studio's profiler. It should go up and come back down. If it climbs each time, you have a leak.

Limit caches, load long data in pages, and remember that in a stack, screens **below** the current one stay in memory.

## Proving a leak

1. Open the app in a release or profile build and look at the memory: 180 MB.
2. Open and close one screen 20 times.
3. Wait a few seconds, so that JavaScript can clear up.
4. Look again. 185 MB is fine. 420 MB is a leak of about 12 MB for each visit.
5. Remove half of the screen's code and repeat. Is it still there?

With step 5, you get to the guilty line in a few rounds, even if you have no idea at the beginning.

## A cache that knows when to stop

```js
export class SmallCache {
  constructor(limit = 50) {
    this.limit = limit;
    this.items = new Map();
  }
  get(key) {
    if (!this.items.has(key)) return undefined;
    const value = this.items.get(key);
    this.items.delete(key);                       // move it to the end: used just now
    this.items.set(key, value);
    return value;
  }
  set(key, value) {
    this.items.delete(key);
    this.items.set(key, value);
    if (this.items.size > this.limit) {
      this.items.delete(this.items.keys().next().value);      // the longest unused
    }
  }
}
```

An ordinary object used as a cache grows for as long as the app is open. For someone who scrolls through pictures for an hour, that means the end. This one keeps the 50 most recently used and forgets the rest.

## Try it

Write a component that starts a timer or a listener and does not clean up. Prove the leak with the five steps, then repair it and prove that it has gone. Test the cache with a limit of 3: put in A, B and C, read A, then put in D. Who had to leave? Finally, look for global arrays and objects in your code that only ever grow.

? What is a common cause of leaks?
+ Listeners that are never removed
- Too many comments
- Short function names
! Return a clean-up function from the effect.
? How can you spot a leak?
+ Memory climbs each time a screen is opened and closed
- The icon changes colour
- The app is updated
! It should return to about the same level.
? What happens to screens lower in a navigation stack?
+ They stay in memory
- They are deleted
- They are sent to the server
! Their timers and listeners keep running too.

# Lazy Loading Components
**Lazy loading** means loading something only when it is needed, so the app opens sooner.

```jsx
import { lazy, Suspense } from "react";

const ReportChart = lazy(() => import("./ReportChart"));

<Suspense fallback={<ChartSkeleton />}>
  <ReportChart data={data} />
</Suspense>
```

The chart's code runs when it is first shown. Good candidates are heavy and rarely opened: charts, maps, editors, video players. Do not do it to small or common components; each split has a cost, and people would see flashes of loading.

Phones differ from the web here. The code is already on the device, so you save **start-up work and memory**, not download time.

Other kinds of "later":

* **Tabs**: React Navigation creates a tab's screen on the first visit by default.
* **Lists**: FlatList does this with rows.
* **Images**: load when near the screen.
* **After interactions**: put off work that is not urgent until an animation is over.

Give the placeholder the same size as the real thing. And load ahead when you can guess the next step, for example fetching the details when a finger touches the row.

## Start-up, second by second

Make a list of everything that happens before the first useful screen appears:

```
Load fonts (4 weights)                      180 ms   -> 2 weights
Read the session from secure storage         40 ms   needed
Start analytics                             120 ms   -> after the first screen
Load the chart library                      210 ms   -> when the report opens
Fetch the profile from the server           600 ms   -> show the saved one, then refresh
Open the database                            60 ms   needed
```

Only two of the six are really needed before people see something. The largest saving is not a cleverly loaded component. It is not waiting for the **network**: show what you knew yesterday, and update it quietly.

## Loading ahead at the right moment

```jsx
const openReport = () => import("./ReportChart");      // the same import, called earlier
const ReportChart = lazy(openReport);

<Pressable onPressIn={openReport} onPress={() => router.push("/report")}>
  <Text>Monthly report</Text>
</Pressable>
```

`onPressIn` fires when the finger touches, roughly a tenth of a second before it is lifted. The chart begins to load in that gap, and often no one ever sees the placeholder.

For lists of pictures, `Image.prefetch(url)` from expo-image does the same for the next page. Do not overdo it: loading ahead costs data that somebody pays for.

## Try it

Measure the time from tapping the icon to the first useful screen, in a release build on a cheap phone, by filming it and counting frames. Make the list above for your app and move two things to later. Measure again. Then lazy-load a heavy component, with a placeholder of exactly the same size. Does anything jump when the real one arrives?

? What do you save most by lazy loading on a phone?
+ Start-up work and memory
- Download of the app
- Battery replacement
! The code is already installed on the device.
? Which component is a good candidate?
+ A large chart on a rarely opened screen
- A button used everywhere
- The home screen title
! It is heavy and not needed at first.
? What does Suspense's fallback do?
+ Shows something while the component loads
- Handles payments
- Restarts the app
! Match its size to the real content.

# Reducing App Bundle Size
A big app loses people: the download costs data, takes time and may not fit. Every megabyte matters on a phone with 16 GB of storage.

First find out what is large. `npx expo-atlas` shows what fills your JavaScript bundle. Android Studio's APK Analyzer shows the whole app.

Then:

* **Remove libraries you barely use.** Replace a large date library with `Intl` or a small one.
* **Import only what you need**: `import debounce from "lodash/debounce"`, not all of `lodash`.
* **Publish an Android App Bundle (AAB)**, not a single APK. Google Play then sends each phone only the parts it needs. EAS does this by default.
* Turn on **R8** to shrink native Android code.
* Compress images, and remove fonts and pictures nobody uses.
* **Download later** what most people never open, such as lesson videos.

**Hermes**, the default JavaScript engine, already makes start-up quicker by preparing code in advance.

Set a limit, such as 30 MB to download, and check it in your build. Size creeps up a little with every feature, and no one notices until it is a problem.

## Finding the heavy ones

```bash
EXPO_ATLAS=true npx expo export --platform android
npx expo-atlas .expo/atlas.jsonl
```

Look at the largest rectangles. Typical discoveries: a date library with 100 languages, an icon set of which you use 12, the same package in two versions, and a library for tests that ended up in the app.

Often the language already has what you need:

```js
const naira = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 });
const day = new Intl.DateTimeFormat("en-NG", { weekday: "short", day: "numeric", month: "short" });

console.log(naira.format(2500));
console.log(day.format(new Date("2026-05-14T12:00:00Z")));
```

Check the result on a real phone, since the JavaScript engine there may support fewer options than your computer.

## A limit that speaks up

```bash
#!/usr/bin/env bash
set -euo pipefail
limit_kb=6000
size_kb=$(find dist -name "*.hbc" -exec du -k {} + | awk '{s += $1} END {print s}')
echo "JavaScript: ${size_kb} KB of ${limit_kb} KB"
[ "$size_kb" -le "$limit_kb" ] || { echo "Too large. What was added?"; exit 1; }
```

Run it in CI after the export. When it fails, the person who added 900 KB learns about it on the same day, while they still remember why.

## Try it

Export your app and write down the size of the JavaScript, the assets and the download shown in the Play Console. Find the three largest packages. For each: can you remove it, replace it or import less of it? Make one change and measure again. How long does the download take on a connection of 1 megabit per second?

? What does an Android App Bundle do?
+ Sends each phone only the parts it needs
- Combines several apps
- Removes the need for testing
! The download is smaller than one APK for all devices.
? What should you do before trying to shrink an app?
+ Find out what takes up the space
- Delete all images
- Rewrite it
! Tools show where the size comes from.
? Which import keeps the bundle smaller?
+ import debounce from "lodash/debounce"
- import _ from "lodash"
- Copying all of lodash into the project
! It includes one function rather than the library.

# App Signing & Certificates
**Signing** proves an app comes from you and has not been changed. Phones refuse unsigned apps, and an update must be signed by the same owner.

**Android** uses a **keystore**, a file with your private key. With **Play App Signing**, Google holds the final key and you sign uploads with a separate **upload key**. If you lose the upload key, Google can reset it. Without Play App Signing, a lost key means you can never update the app.

**iOS** uses two things from your Apple account: a **distribution certificate** (who you are) and a **provisioning profile** (which app, with which features). Certificates last a year and must be renewed; apps already in the store keep working.

With Expo, **EAS** creates and stores all this for you:

```bash
eas credentials
eas build --platform all
```

Protect them:

* Never commit a keystore or its password.
* Keep a backup in a password manager, with more than one trusted person having access.
* Use an account owned by the organisation, not by one developer who may leave.

## Before something goes wrong

Write one page for your team and keep it with the passwords:

```
App            Kora Expenses, com.kora.expenses
Google Play    account owner: Kora Foods Ltd; admins: Ada, Musa
               Play App Signing: yes. Upload key: held by EAS, copy in the vault
Apple          team Kora Foods Ltd; account holder: Ada
               distribution certificate ends 14 March 2027
Expo           organisation "kora", not a personal account
Reminder       30 days before each date, to apps@kora.example
Backup test    last tried 2 May 2026: Musa, on a new laptop, 25 minutes
```

The most frequent disaster is not an attack. A developer leaves, and the only account, key and password leave with them.

## Which app is this, really?

Compare fingerprints when Google sign-in or maps work in testing and fail in the store version. The store signs with **another key**, so its fingerprint has to be registered as well:

```bash
keytool -list -v -keystore upload.jks -alias upload | grep SHA256
apksigner verify --print-certs app.apk
```

The fingerprint of the final key is in the Play Console, under app signing. Add it wherever the first one was entered. This one step solves a great many "it works on my phone" reports.

## Try it

Write the page above for a real or an invented app. Find out who could release an update tomorrow if you were ill. Then build an app with EAS, look at the fingerprint with `eas credentials` and compare it with the one in the file. If you use a keystore of your own, restore it from the backup on another computer and time it.

? What does signing prove?
+ Who made the app and that it was not changed
- That the app has no bugs
- That it is free
! Phones check it before installing or updating.
? What does Play App Signing help with?
+ A lost upload key can be reset
- It writes your code
- It avoids the review
! Google keeps the final signing key safely.
? Who should own the developer account?
+ The organisation
- A freelance developer
- Any user
! Otherwise you may lose control when someone leaves.

# Building for Production
Development builds include debugging tools and are slow. A **production** build is optimised and signed.

With **EAS Build** you can build in the cloud, including iOS apps without a Mac. Profiles live in `eas.json`:

```json
{
  "build": {
    "development": { "developmentClient": true, "distribution": "internal" },
    "preview": { "distribution": "internal", "android": { "buildType": "apk" } },
    "production": { "autoIncrement": true }
  }
}
```

```bash
eas build --profile preview --platform android
```

The preview profile gives an APK you can send to testers by link. Production makes an **AAB** for Google Play and an **IPA** for Apple.

Before you build:

* The version, icon and splash screen are correct.
* Addresses point to the live server.
* Test data, logs and hidden developer menus are gone.
* Every permission is needed and explained.

Then test **that build** on real phones: a clean install, an **update over the old version** (does saved data survive?), no internet, low storage. Many bugs appear only in release builds.

## A test plan for the release build

```
New installation       opens, sign-in, main task, from a cold start
Update over 1.5.0      still signed in? drafts there? database converted?
No network             opens and shows old data
Slow network           nothing is sent twice
Refused permissions    camera, notifications, location
Small phone, large font    every button can be reached
Dark mode              every text can be read
Time zone, language    a date after midnight, a comma as decimal sign
```

The second line finds the worst bugs. Install the old version **from the store**, use it like a real person and then install the new one over it. A mistake in changing the database is not visible with a new installation, and it can cost existing users all their data.

## Changing the database on the phone

```js
export async function migrate(db) {
  const { user_version: now } = await db.getFirstAsync("PRAGMA user_version");
  const steps = [
    "CREATE TABLE sales (id TEXT PRIMARY KEY, item TEXT NOT NULL, amount INTEGER NOT NULL)",
    "ALTER TABLE sales ADD COLUMN synced INTEGER NOT NULL DEFAULT 0",
    "ALTER TABLE sales ADD COLUMN note TEXT",
  ];
  for (let v = now; v < steps.length; v++) {
    await db.withTransactionAsync(async () => {
      await db.execAsync(steps[v]);
      await db.execAsync(`PRAGMA user_version = ${v + 1}`);
    });
  }
}
```

Someone may jump from version 1 straight to version 3, after a year without updates. The steps run one after another, each exactly once. Never change an old step. Only add new ones.

## Try it

Build a preview version, send it to two people with different phones and give them the plan above. Which line did your own testing never cover? Then use the function: create a database with the first step only, add rows, and run the rest. Are the rows still there, and what is `synced` for them?

? Which format do you upload to Google Play?
+ AAB
- IPA
- ZIP
! IPA is for Apple; APK is handy for testers.
? What does EAS Build make possible without a Mac?
+ Building an iOS app
- Designing icons
- Skipping review
! The build runs on machines in the cloud.
? Why test updating from the old version?
+ To make sure saved data still works
- Because stores ask for a video
- To make it bigger
! Changes to stored data can break existing users.

# App Store & Play Store Submission
Prepare the store page before the build is ready.

You need: a name and short description, a full description, an icon, screenshots for the required sizes, a category, an age rating, a **privacy policy** link, contact details, and answers about data collection (App Privacy on Apple, Data safety on Google).

Test with real people first. Apple uses **TestFlight**; Google has internal, closed and open **testing tracks**. New personal Google accounts must run a closed test with a number of people for a set time before release, so plan for it.

```bash
eas submit --platform android
```

Reviews usually take a day or so, sometimes longer. Do not promise a launch date that depends on same-day approval.

If you are rejected, stay calm. Read the exact rule quoted, fix it or explain politely, and submit again. It happens to everyone.

Use a **staged rollout**: release to 5 percent, watch crashes and reviews, then 20, 50, 100. You can pause if something is wrong. Apple offers a similar phased release over seven days.

After launch, answer reviews kindly. A good reply can change a one-star review.

## A rejection, answered well

"Guideline 5.1.1: Your app requires users to register before accessing features that are not account-based."

Do not argue at once. Read it again: they wanted to look around without an account. Is that possible? Yes, for the price list. So change it, and answer:

*Thank you for the review. From version 1.0.1, the price list and the calculator can be used without an account. Registration is needed only to save expenses across devices. To see it, open the app and tap "Look around". Test account: reviewer@kora.example, password in the notes.*

It names the change, explains why the rest is needed and shows the way. If you believe that the reviewer misunderstood something, explain it with a short video. There is also a way to appeal.

## A calm launch

```
Mon   the build goes to review, "release manually" selected
Wed   approved. Nothing happens yet.
Thu   10:00, release to 5%. Not on a Friday.
Fri   crash-free 99.7%, two reviews read. 20%.
Mon   50%.   Tue   100%. Now the newsletter goes out.
```

Tell marketing the date on which it will be **everywhere**, and not the day of the approval. And decide beforehand what would make you stop: for example, crash-free under 99 percent, or a wrong amount for even one person.

## Try it

Write the complete submission for your app: the name, the texts, answers to the data questions, notes for reviewers and a test account that works. Give everything to a friend who plays the reviewer, with a new phone and no help from you. What did they ask? Then write your launch plan with days, percentages and the limits for stopping.

? What is a staged rollout?
+ Releasing to a small share of users first
- Launching in a theatre
- Releasing on two stores
! You can pause before a bug reaches everyone.
? What does Apple use for beta testing?
+ TestFlight
- Play Console
- Expo Go
! Google uses testing tracks in Play Console.
? Your app is rejected. What is the best response?
+ Read the rule quoted, fix the issue and resubmit
- Open a new account
- Submit the same build again
! Reviewers state which guideline was not met.

# Versioning & Updates
An app has two numbers. The **version** (`1.4.0`) is for people. The **build number** (iOS) or **versionCode** (Android) is for the stores and must go up with every upload. `autoIncrement` in EAS looks after the second.

A common meaning for the first is major.minor.patch: big change, new feature, fix.

There are two ways to update:

* **Store update**: needed for any native change, such as a new library with native code, a permission or an icon. It goes through review, and not everyone installs it.
* **Over-the-air (OTA)** with **EAS Update**: replaces only JavaScript and images, within minutes. Good for fixes and text. Stores do not allow you to change the app's main purpose this way.

```bash
eas update --channel production --message "Fix wrong total on the summary"
```

The **runtime version** makes sure an update reaches only apps with matching native code.

Old versions stay in use for months. So your server must keep supporting them, and add fields rather than remove them. Build in a way to say "Please update", for the day you must stop supporting one.

Write release notes people understand: "Your monthly total now includes refunds", not "Bug fixes".

## The day version 1.3 has to go

Your server is going to drop an old address. Old apps in use will fail, and you cannot update them by force. So build the message into version 1.0:

```js
export function compare(a, b) {
  const x = a.split(".").map(Number), y = b.split(".").map(Number);
  for (let i = 0; i < 3; i++) if ((x[i] ?? 0) !== (y[i] ?? 0)) return (x[i] ?? 0) - (y[i] ?? 0);
  return 0;
}

export function updateNeed(mine, { minimum, latest }) {
  if (compare(mine, minimum) < 0) return "must";
  if (compare(mine, latest) < 0) return "could";
  return "none";
}
```

The app asks the server for `minimum` and `latest` when it opens. "must" shows a page with a button that leads to the store. "could" shows a small line that can be closed. If the server does not answer, let people in.

Compare numbers, not text. As text, "1.10.0" comes before "1.9.0", and your newest version would be told to update.

## How long must the server be patient?

Look at your statistics: which share of active people still use each version? Often a few percent are still on a version from a year ago, on phones with full storage. Decide on a rule, such as "we support 12 months", publish it, warn them in the app for four weeks and only then raise `minimum`.

## Try it

Test `compare` with at least eight pairs, including `1.10.0` with `1.9.9` and `2.0` with `2.0.0`. Build the "must" page and see it by raising the minimum. Then write release notes for the last five changes you made to a project. Would your grandmother understand why she should update?

? What can an over-the-air update change?
+ JavaScript and images
- Native libraries
- The app identifier
! Native changes need a store release.
? Which number must rise with every store upload?
+ The build number or versionCode
- The price
- The number of screenshots
! Stores use it to order the builds.
? Why must your server support old app versions?
+ Many people do not update for months
- Old phones are faster
- Stores delete new versions
! Removing a field may break their app.

# Over-the-Air Updates
A store review can take hours or days. An **over-the-air (OTA) update** sends new JavaScript and images straight to installed apps, so a small fix can reach people the same day.

With EAS Update:

```bash
eas update --branch production --message "Fix total on receipt"
```

The app checks when it opens, downloads in the background and uses the new version the next time it starts.

What you can change this way: JavaScript, styles, text and images. What you cannot: native code, permissions, the app icon or anything that needs a new native library. Those need a new build and a review.

A **runtime version** keeps the two in step. An update is only given to builds with the matching number, so new JavaScript never meets old native code.

Be careful, because it reaches everyone quickly:

* Send it to testers first
* Release to 10% and watch crash reports
* Know how to go back before you start

Store rules still apply. You may fix and improve your app, but not turn it into a different one that reviewers never saw.

## A repair on a Tuesday

```bash
# 1. to testers first
eas update --branch preview --message "Total ignores refunds"

# 2. to 10% of everyone
eas update --branch production --message "Total ignores refunds" --rollout-percentage 10

# 3. everything fine? to everybody. Something wrong? back again:
eas update:rollback
```

Wait at least an hour between steps 2 and 3, and look at the crash reports. An update that crashes at start-up is the worst case, because the app may close before it can load the repair. Expo has a safeguard that returns to an earlier version if a new one fails right away, but do not rely on it.

Many people will see the change only at the **second** opening, since the first one downloads it. Keep that in mind before you answer "it's repaired" to an angry customer. "Please close the app completely and open it twice" is the more helpful reply.

## Can this go over the air?

```
A wrong word                                    yes
A calculation error                             yes
A new screen with existing libraries            yes, within the app's purpose
A new library with native code                  no, a new build
A new permission                                no, a new build
A new SDK version                               no, a new build
A hidden casino                                 no, and you will lose your account
```

If you are unsure whether a change is native, `npx expo-updates fingerprint:generate` calculates a fingerprint of the native part. If it is the same as that of the published build, an update is possible.

## Try it

Set up EAS Update in a small app with a preview and a production channel. Send an update to preview and count how many times you have to open the app until you see it. Then publish a deliberately bad one, roll it back and time it. Write the checklist that you want to have in front of you when it happens for real.

? What can an OTA update change?
+ JavaScript, text and images
- The camera permission
- The app's native libraries
! Native changes need a new build.
? What does the runtime version prevent?
+ New JavaScript running on an incompatible build
- Users changing the time
- Slow downloads
! Only matching builds receive the update.
? How should you release an update?
+ To testers, then a small share, then everyone
- To everyone at once on Friday night
- Never
! A small release limits the damage of a mistake.

# Monitoring & Analytics
After release, three questions matter: is it **working**, is it **used**, does it **help**?

**Working**: crash-free users, start-up time, failed requests. Tools: Sentry, Crashlytics, Play Console's **Android vitals**. Poor vitals can lower your position in the store.

**Used**: active users per day and month, and **retention**, the share who return after 1, 7 and 30 days. Downloads look good in a presentation but say little; retention tells you if people find it useful.

**Helps**: the main action people came for. In an expense app, how many recorded an expense this week?

Track a few clear **events**, named the same way:

```js
analytics.track("expense_added", { category: "transport", has_photo: true });
```

Look at a **funnel**: opened form 1,000 → typed amount 800 → saved 420. The largest drop shows where to look. Then watch five people to learn *why*.

Collect little, avoid personal details, ask for consent where the law requires it, and on iOS ask before tracking across other companies' apps. Before adding an event, say which decision it will help you make. If there is none, do not collect it.

## From a number to a decision

```js
export function funnel(events, steps) {
  const people = new Map();
  for (const { user, name } of [...events].sort((a, b) => a.at - b.at)) {
    const reached = people.get(user) ?? 0;
    if (name === steps[reached]) people.set(user, reached + 1);
  }
  const counts = steps.map((_, i) => [...people.values()].filter((n) => n > i).length);
  return steps.map((step, i) => ({
    step,
    people: counts[i],
    fromPrevious: i === 0 ? 100 : Math.round((100 * counts[i]) / (counts[i - 1] || 1)),
  }));
}
```

It counts **people**, not taps, and only in the right order. Suppose it says: opened the form 1,000, typed an amount 800, chose a category 440, saved 420. Almost everyone who chooses a category also saves. The choice itself loses 45 percent.

The numbers show **where**. Watch five people to learn why. Perhaps there are 24 categories, and "Fuel for the generator" fits none of them. Suggest the last one used, allow saving without one, and measure again.

## Retention, honestly

"40 percent return after a week" means nothing without a comparison. Compare groups: those who recorded an expense on the first day against those who did not. If the first group returns three times as often, help new people to their first entry. But remember that keen people do both. Only an experiment shows whether the help itself is what works.

## Try it

Write down the one action that shows that your app is useful. Choose no more than six events around it, each with a decision it serves. Test `funnel` with ten invented people, including one who does the steps in the wrong order. Then look at the list from the view of a user: is there anything in it that you would not want to be known about you?

? What does retention measure?
+ How many people come back
- How many download
- How large the app is
! It shows whether the app is useful over time.
? A funnel shows 800 typed an amount but only 420 saved. What next?
+ Study the step between them
- Buy more adverts
- Remove the form
! The biggest drop is where people have trouble.
? When should you add an analytics event?
+ When it will help you make a decision
- For every tap
- Never
! Unused data is a cost and a privacy risk.
