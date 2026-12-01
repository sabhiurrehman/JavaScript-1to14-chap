
// Chapter 01 - Alerts

alert("Hello World");


// Chapter 02 - Variables for Strings

var firstName = "Ali";
var lastName = "Khan";

var fullName = firstName + " " + lastName;

console.log(fullName);


// Chapter 03 - Variables for Numbers

var num1 = 10;
var num2 = 5;

var total = num1 + num2;

console.log(total);


// Chapter 04 - Variable Names

var userName = "Ali";
var user_age = 15;
var $price = 100;

console.log(userName);
console.log(user_age);
console.log($price);


// Chapter 05 - Math Expressions

var number1 = 20;
var number2 = 5;

console.log(number1 + number2);
console.log(number1 - number2);
console.log(number1 * number2);
console.log(number1 / number2);


// Chapter 06 - Math Expressions: Unfamiliar Operators

var number = 10;

console.log(number % 3);

number++;

console.log(number);

number--;

console.log(number);


// Chapter 07 - Eliminating Ambiguity

var result1 = 2 + 3 * 4;
var result2 = (2 + 3) * 4;

console.log(result1);
console.log(result2);


// Chapter 08 - Concatenating Text Strings

var firstName = "Ali";
var city = "Karachi";

var message = "My name is " + firstName + " and I live in " + city;

console.log(message);


// Chapter 09 - Prompts

var userName = prompt("Enter your name");

alert("Welcome " + userName);


// Chapter 10 - if Statements

var age = 18;

if (age >= 18) {
    console.log("You are eligible");
}


// Chapter 11 - Comparison Operators

var num1 = 10;
var num2 = 5;

console.log(num1 > num2);
console.log(num1 < num2);
console.log(num1 === num2);
console.log(num1 !== num2);


// Chapter 12 - if else Statements

var marks = 75;

if (marks >= 80) {
    console.log("Grade A");
} else if (marks >= 60) {
    console.log("Grade B");
} else {
    console.log("Fail");
}


// Chapter 13 - Testing Sets of Conditions

var age = 20;
var hasCard = true;

if (age >= 18 && hasCard === true) {
    console.log("Entry allowed");
}


// Chapter 14 - Nested if Statements

var age = 20;
var hasID = true;

if (age >= 18) {

    if (hasID === true) {
        console.log("You can enter");
    }

}
