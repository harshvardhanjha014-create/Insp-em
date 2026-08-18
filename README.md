# Insp'em 🚀

> **You build actual stuff, be proud of that.**

**Insp'em** is a simple motivational Chrome extension I built while learning JavaScript.

The idea is simple: click a button, get a random developer-focused motivational quote and a randomly selected image.

It started as a small JavaScript project and became one of my first experiments with building something that actually runs as a browser extension.

---

## ✨ Features

- 👋 Simple developer-focused greeting
- 💬 Random motivational quotes
- 🖼️ Randomly selected images
- 🔄 New quote and image on every click
- 🎨 Clean, minimal interface
- 🧩 Built as a Chrome Extension
- 🔒 Requires no special permissions

---

## 🛠️ Tech Stack

- **HTML** — Structure
- **CSS** — Styling and layout
- **JavaScript** — Logic and DOM manipulation
- **Chrome Extension Manifest V3** — Browser extension configuration

No frameworks.  
No libraries.  
Just vanilla HTML, CSS, and JavaScript.

---

## 📂 Project Structure

```text
Insp'em/
│
├── index.html
├── style.css
├── index.js
├── manifest.json
│
├── img1.jpeg
├── img2.jpeg
├── img3.jpeg
├── img4.jpeg
└── img5.jpeg
```

---

## 🧠 What I Learned

Building Insp'em helped me practice several JavaScript concepts:

- Selecting HTML elements with `getElementById()`
- Handling button click events
- Creating and modifying DOM elements
- Using arrays to store data
- Generating random numbers with `Math.random()`
- Using `Math.floor()`
- Dynamically changing text with `textContent`
- Dynamically creating images with `document.createElement()`
- Changing image sources dynamically
- Using template literals
- Clearing previously generated content
- Connecting JavaScript with HTML and CSS
- Structuring a basic Chrome extension

---

## 🔄 How It Works

When the user clicks **"Yes! Go ahead"**, two things happen.

### 1. A random quote is selected

JavaScript randomly selects a motivational quote from the stored quote arrays and displays it on the page.

### 2. A random image is displayed

A random number is generated between `1` and `5`.

That number is then used to construct the image filename:

```javascript
image.src = `img${random_img}.jpeg`;
```

So if the generated number is `3`, the extension displays:

```text
img3.jpeg
```

The previous image is cleared before the new one is displayed.

---

## 🚀 Running It Locally

You can run the project directly in Chrome as an unpacked extension.

### 1. Clone the repository

```bash
git clone <your-repository-url>
```

### 2. Open Chrome Extensions

Go to:

```text
chrome://extensions
```

### 3. Enable Developer Mode

Turn on **Developer mode** in the top-right corner.

### 4. Load the extension

Click:

```text
Load unpacked
```

Select the project's root folder.

### 5. Open Insp'em

Pin the extension from the Chrome extensions menu and click its icon.

---

## 📸 Preview

_Add screenshots or a GIF of the extension here._

For example:

```markdown
![Insp'em Preview](preview.png)
```

A short GIF showing the button being clicked and the quote/image changing would also make the repository more interesting.

---

## 🔮 Future Improvements

This project is intentionally simple, but there are plenty of things I could add later:

- [ ] Add more quotes
- [ ] Add more images
- [ ] Add smooth animations
- [ ] Add multiple motivational categories
- [ ] Add a quote-favourite system
- [ ] Store favourite quotes using `localStorage`
- [ ] Add a dark/light theme
- [ ] Improve responsive sizing
- [ ] Add a proper extension icon
- [ ] Add a settings page
- [ ] Allow users to add their own quotes
- [ ] Improve the UI/UX

---

## 🎯 Why I Built This

I originally started learning JavaScript because I wanted to build Chrome extensions.

**Insp'em** is one of my first steps toward that goal.

It's intentionally small, but that's the point.

The goal wasn't to build something huge.

The goal was to **build something real**.

---

## 📚 Status

**Version:** `1.0`

This is an early learning project and will evolve as I learn more JavaScript and Chrome Extension development.

---

## 👨‍💻 Author

**Harshvardhan Jha**

Learning. Building. Breaking things. Fixing them.

> **Don't just learn to code. Build with it.**
