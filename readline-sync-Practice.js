const readline = require('readline-sync');

let name = readline.question("What is your name? ");
console.log("Hello, " + name + ". Let's test your knowledge of values, data types, and operations!");

let q1Answer = readline.question("Question 1: Which data type represents a logical entity that can be true or false? "); //Boolean
let q2Answer = readline.question("Question 2: Which data type would you use to define a value with multiple unique properties? "); //Object
let q3Answer = readline.question("Question 3: Which operator allows you to determine the data type of any value? "); //typeof
let q4Answer = readline.question("Question 4: What is an example of a value that will be implictly stored as a Number? "); //any number 
let q5Answer = readline.question("Question 5: What can you assign to a variable to show that the variable currently has no meaningful value? "); //null
console.log("Your answers included:\nQuestion 1: " + q1Answer + "\nQuestion 2: " + q2Answer + "\nQuestion 3: " + q3Answer + "\nQuestion 4: " + q4Answer + "\nQuestion 5: " + q5Answer);



