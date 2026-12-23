# Mobile Platforms Overview (iOS, Android)
Two systems run almost every phone. **Android**, led by Google, runs on devices from many makers at every price and has most of the world's users, including most in Africa and Asia. **iOS** runs only on Apple's iPhone, with strong use in North America, parts of Europe and Japan.

What this means for you:

* **Variety**: Android has thousands of screen sizes and speeds. Test on a low-cost phone, not only a new one.
* **Versions**: iPhone users update quickly. Many Android phones stay on older versions, so you must decide the oldest you will support.
* **Tools**: Android apps can be built on any computer. Building for iOS needs a Mac or a cloud build service.
* **Design habits**: Android has a system Back gesture everywhere. iOS uses a back link at the top left and a swipe from the edge.
* **Stores**: Google Play charges once for a developer account; Apple charges every year.

Choose by your audience. If your customers are market traders in Ibadan, start with Android and plan for little storage, costly data and patchy signal.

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
