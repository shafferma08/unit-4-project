/* =====================================================
   Refactor Project - Your Unit 4 Project
   =====================================================

   Your mission: Take this working guessing game and
   REFACTOR it using functions.

   The code below WORKS as-is. Your job isn't to make it
   work, it's to make it CLEAN.

   You'll pull chunks of this code into named functions,
   so that instead of one long script, you have several
   small named chunks that work together.

   The game should still play exactly the same way after
   you're done. The only thing that changes is HOW the
   code is organized.

   Requirements:
   - Create AT LEAST 5 custom functions
   - AT LEAST 3 should use parameters AND return values
   - AT LEAST 1 function should CALL ANOTHER function
   - Try an arrow function for one of them (bonus)
   ===================================================== */


// =====================================================
// THE OLD CODE (this works, but it's one big blob)
// =====================================================
// Your job is to refactor this into functions.
// Leave this here as reference until you've built
// your functions, then delete it!

const secret = Math.floor(Math.random() * 100) + 1;
let guess = 0;
let attempts = 0;

while (guess !== secret) {
  guess = Number(prompt("Guess a number between 1 and 100:"));
  attempts = attempts + 1;

  if (guess < secret) {
    console.log("Too low!");
  } else if (guess > secret) {
    console.log("Too high!");
  } else {
    console.log(`You got it in ${attempts} tries!`);
  }
}

document.getElementById("result").textContent = `You got it! The number was ${secret}.`;
document.getElementById("stats").textContent = `It took you ${attempts} attempts.`;


// =====================================================
// YOUR REFACTOR STARTS BELOW
// =====================================================
// Don't delete the old code until you've built and tested
// your new version. Keep them both for now.


// =====================================================
// FUNCTION 1: Generate the secret number
// =====================================================
// Hint: Make a function called generateSecret (or whatever
// name you pick) that takes no parameters but RETURNS a
// random number between 1 and 100.
// 
// This replaces: const secret = Math.floor(Math.random() * 100) + 1;
// Write your code here:




// =====================================================
// FUNCTION 2: Get a guess from the user
// =====================================================
// Hint: Make a function that prompts the user and RETURNS
// their guess as a number (don't forget Number()!).
// 
// This replaces: guess = Number(prompt("Guess a number..."));
// Write your code here:




// =====================================================
// FUNCTION 3: Check the guess and give feedback
// =====================================================
// Hint: Make a function that takes TWO parameters:
// the user's guess AND the secret.
// Inside, use if/else if/else to log "Too low!", "Too high!",
// or "You got it!".
// This function doesn't need to return anything, it just logs.
// 
// This replaces: the big if/else if/else block
// Write your code here:




// =====================================================
// FUNCTION 4: Update the page with the final result
// =====================================================
// Hint: Make a function that takes two parameters (secret
// and attempts) and updates both paragraphs on the page.
// This wraps up your DOM stuff neatly.
// 
// This replaces: the two document.getElementById lines
// Write your code here:




// =====================================================
// FUNCTION 5: The main game function
// =====================================================
// Hint: This is the function that USES all your other
// functions to run the game. It calls generateSecret,
// runs the while loop, calls your other functions, etc.
//
// This replaces: the while loop logic
// Write your code here:




// =====================================================
// Now CALL your main game function to start the game!
// =====================================================



// =====================================================
// BONUS CHALLENGES (Pick at least 2)
// =====================================================
//
// BONUS 1: Arrow function
// Rewrite ONE of your functions as an arrow function.
// Example: const generateSecret = () => Math.floor(Math.random() * 100) + 1;
//
//
// BONUS 2: Nested function call
// Make sure one of your functions CALLS another function
// inside it. Like your main game function calls getGuess().
// (You probably did this already! Check.)
//
//
// BONUS 3: Difficulty selector
// Add a function like setDifficulty() that asks the user for
// "easy" (1-50), "medium" (1-100), or "hard" (1-500) and
// returns the max number. Then pass that to generateSecret.
//
//
// BONUS 4: Input validation function
// Wrap your Number(prompt(...)) in a function that also
// checks for isNaN and re-prompts if the input is bad.



// =====================================================
// DONE! Save everything and open index.html.
// The game should play EXACTLY the same as before.
// The magic is in how clean your code looks now. \u2728
// =====================================================
