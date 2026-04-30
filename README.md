# Refactor Project - Unit 4

Your Unit 4 JavaScript project! This one is different from the earlier units. You're not building a NEW program, you're cleaning up an OLD one.

## What is refactoring?

Refactoring means rewriting code to be cleaner without changing what it does. Think of it like reorganizing your bedroom: the same stuff, but now you can find things and it looks nicer.

## Getting Started

1. **Clone this repo** to your computer
2. Open the folder in your editor
3. Open `index.html` in a browser, the guessing game should already work!

## Your Job

The guessing game from Unit 3 is already in `js/script.js`, working exactly like before. Your mission is to refactor it into FUNCTIONS.

The GAME stays exactly the same from the user's perspective. But the CODE should be broken up into clean, named functions.

## Requirements

- ✅ Create at least **5 custom functions**
- ✅ At least **3 functions** should use parameters AND return values
- ✅ At least **1 function** should call another function (nested)
- ✅ Try to use at least **1 arrow function** (bonus points!)
- ✅ The game should still play exactly the same way

## Files

- `index.html` — structure is done, just has the card
- `css/styles.css` — finished for you, don't touch
- `js/script.js` — the OLD code is here, plus hints for refactoring it

## Strategy

The script.js file keeps the old code at the top (so you can reference it) and gives you hints for 5 functions to build. Don't delete the old code until your new version works!

Suggested order:
1. Build function #1 (generateSecret). Test it.
2. Build function #2 (get a guess). Test it.
3. Build function #3 (check guess). Test it.
4. Build function #4 (update page). Test it.
5. Build function #5 (main game). Test the whole thing.
6. Once it all works, DELETE the old code at the top.

## ⚠️ Important tip

Before you delete the old code, comment it out first:

```js
/*
const secret = Math.floor(Math.random() * 100) + 1;
let guess = 0;
// ...etc
*/
```

That way if your refactor isn't quite working, you can compare them side by side.

## Stuck?

1. Open the browser console (F12) and look for errors
2. "X is not defined" usually means you're using a variable outside its function (scope issue)
3. Getting `undefined` somewhere? Did you forget `return`?
4. Nothing happens? Did you CALL your main function at the bottom?
5. Go back to your codealong file from class for reference

## When You're Done

The game should play exactly like before, but your code should look like a series of clean named functions. Share the repo with Ms. Shaffer for review!

You got this! 🧠✨
