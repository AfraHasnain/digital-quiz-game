// ===== DIGITAL QUIZ GAME =====
const readlineSync = require('readline-sync');
const chalk = require('chalk');

const questions = [
  { question: "1. What is the full form of HTML?", options: ["A) Hyper Text Markup Language", "B) Home Text Markup Language", "C) High Text Machine Language", "D) Hyperlink Text Language"], answer: "A" },
  { question: "2. Which language is used to style a web page?", options: ["A) HTML", "B) CSS", "C) JavaScript", "D) Python"], answer: "B" },
  { question: "3. What is the full form of CSS?", options: ["A) Computer Style Sheet", "B) Cascading Style Sheets", "C) Creative Style System", "D) Colorful Style Sheet"], answer: "B" },
  { question: "4. Which language is used to make a website interactive?", options: ["A) HTML", "B) CSS", "C) JavaScript", "D) Word"], answer: "C" },
  { question: "5. Which is the largest heading tag in HTML?", options: ["A) <h6>", "B) <h1>", "C) <head>", "D) <p>"], answer: "B" },
  { question: "6. Which tag is used to create a link in HTML?", options: ["A) <p>", "B) <img>", "C) <a>", "D) <div>"], answer: "C" },
  { question: "7. Which property is used to change text color in CSS?", options: ["A) text-color", "B) font-color", "C) color", "D) background"], answer: "C" },
  { question: "8. Which tag is used to show an image in HTML?", options: ["A) <image>", "B) <img>", "C) <pic>", "D) <src>"], answer: "B" },
  { question: "9. Which is used to show a message in JavaScript?", options: ["A) print('hi')", "B) console.log('hi')", "C) show('hi')", "D) echo('hi')"], answer: "B" },
  { question: "10. What does Frontend mean?", options: ["A) The part of the website user can see", "B) The database of the website", "C) The server of the website", "D) The password of the website"], answer: "A" }
];

console.log(chalk.blue.bold("\n===== DIGITAL QUIZ GAME =====\n"));
let name = readlineSync.question("Enter your name: ");
console.log(chalk.yellow(`\nWelcome ${name}! Let's start...\n`));

let score = 0;

for (let i = 0; i < questions.length; i++) {
  console.log(chalk.cyan.bold(questions[i].question));
  questions[i].options.forEach(opt => console.log(opt));
  let userAnswer = readlineSync.question(chalk.white("\nYour Answer (A/B/C/D): ")).toUpperCase();

  if (userAnswer === questions[i].answer) {
    console.log(chalk.green("✓ Correct!\n"));
    score++;
  } else {
    console.log(chalk.red(`✗ Wrong! Correct answer is ${questions[i].answer}\n`));
  }
}

console.log(chalk.blue.bold("===== RESULT ====="));
console.log(chalk.white(`Name: ${name}`));
console.log(chalk.white(`Score: ${score} / ${questions.length}`));

if (score === 10) console.log(chalk.green.bold("Excellent! Perfect Score! 🏆"));
else if (score >= 7) console.log(chalk.green.bold("Great Job! You Passed! 🎉"));
else if (score >= 5) console.log(chalk.yellow.bold("Good Try! Keep Practicing! 🙂"));
else console.log(chalk.red.bold("Don't Give Up! Try Again! 💪"));