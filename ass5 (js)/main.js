// Q1
// let x = prompt("Enter Number: ")
// console.log("OutPut: " ,x);
// ====================================

// Q2
// let x = prompt("Enter Number: ");
// if(x % 3 == 0 && x % 4 == 0){
//     console.log("Yes")
// }
// else{
//     console.log("NO")
// }
// ====================================

// Q3
// let a = prompt("Enter the first number: ")
// let b = prompt("Enter the second number: ")
// console.log("OutPut: " + Math.max(a, b))
// ====================================

// Q4
// let x = prompt("Enter Number: ");
// if(x < 0){
//     console.log("OutPut: Negative")
// }
// else{
//     console.log("OutPut: Positive")
// }
// ====================================

// Q5
// let a = prompt("Enter the first number: ")
// let b = prompt("Enter the second number: ")    
// let c = prompt("Enter the third number: ")    
// console.log("Max Element: " + Math.max(a, b, c))
// console.log("Min Element: " + Math.min(a, b, c))
// ====================================

// Q6
// let x = prompt("Enter number: ");
// if(x % 2 == 0){
//     console.log("Even")
// }
// else{
//     console.log("Odd")
// }
// ====================================

// Q7
// let ch = prompt("Enter Char: ");
// if(ch == 'a' | ch == 'e' | ch == 'i' | ch == 'o' | ch == 'u'){
//     console.log("vowel")
// }
// else{
//     console.log("Consonant")
// }
// ====================================

// Q8
// let n = prompt("Enter Number: ")
// for(var i = 1; i <= n; i++){
//     console.log(i)
// }
// ====================================

// Q9
// let x = Number(prompt("Enter Number: "))
// let limit = x * 12
// console.log(x)
// console.log(limit)
// for(let i = x; i <= limit; i += x){
//     console.log(i)
// }
// ====================================

// Q10
// let n = Number(prompt("Enter Number: "))
// for(let i = 2; i <= n; i += 2){
//     console.log(i)
// }
// ====================================

// Q11
// let a = prompt("Enter First number: ")
// let b = prompt("Enter Second number: ")
// let res = 1
// for(i = 0; i < b; i++){
//     res *= a;
// }
// console.log(res)
// ====================================

// Q12
// let m1 = Number(prompt("Enter marks of subject 1:"));
// let m2 = Number(prompt("Enter marks of subject 2:"));
// let m3 = Number(prompt("Enter marks of subject 3:"));
// let m4 = Number(prompt("Enter marks of subject 4:"));
// let m5 = Number(prompt("Enter marks of subject 5:"));
// let total = m1 + m2 + m3 + m4 + m5
// let avg = total / 5
// let percentage = (total / 500) * 100
// console.log("Total Marks: " + total)
// console.log("Average: " + avg)
// console.log("Percentage: " + percentage)
// ====================================

// Q13
// let month = Number(prompt("Enter month number: "));
// let days = 0;
// switch (month) {
//     case 1: 
//     case 3: 
//     case 5: 
//     case 7:
//     case 8: 
//     case 10: 
//     case 12: 
//         days = 31;
//         break;
//     case 4: 
//     case 6:
//     case 9: 
//     case 11: 
//         days = 30;
//         break;
//     case 2:
//         days = 28;
//         break;
//     default:
//         console.log("Invalid INput please write number between (1:12)");
// }
// if(days){
//     console.log("Days in Month: " + days);
// }
// ====================================

// Q14
// let sub1 = Number(prompt("Enter Physics marks:"));
// let sub2 = Number(prompt("Enter Chemistry marks:"));
// let sub3 = Number(prompt("Enter Biology marks:"));
// let sub4 = Number(prompt("Enter Mathematics marks:"));
// let sub5 = Number(prompt("Enter Computer marks:"));

// let total = sub1 + sub2 + sub3 + sub4 + sub5;
// let percentage = (total / 500) * 100;
// let Grade = "";

// if (percentage >= 90 && percentage <= 100) {
//     Grade = "A";
// } else if (percentage >= 80 && percentage < 90) {
//     Grade = "B";
// } else if (percentage >= 70 && percentage < 80) {
//     Grade = "C";
// } else if (percentage >= 60 && percentage < 70) {
//     Grade = "D";
// } else if (percentage >= 50 && percentage < 60) {
//     Grade = "E";
// } else if (percentage >= 0 && percentage < 50) {
//     Grade = "F";
// } else {
//     console.log("Invalid Input");
// }

// if (Grade) {
//     console.log("Student Grade: " + Grade);
// }
// ====================================

// Q16
// let ch = prompt("Enter a single alphabet:").toLowerCase();

// switch (ch) {
//     case "a":
//     case "e":
//     case "i":
//     case "o":
//     case "u":
//         console.log(ch + " is a Vowel");
//         break;
//     default:
//         console.log(ch + " is a Consonant");
// }
// ====================================

// Q18
// let num = Number(prompt("Enter a number:"));

// switch (num % 2) {
//     case 0:
//         console.log(num + " is Even");
//         break;
//     case 1:
//         console.log(num + " is Odd");
//         break;
// }
// ====================================

// Q19
// let a = Number(prompt("Enter first number:"));
// let b = Number(prompt("Enter second number:"));
// let op = prompt("Enter operator (+, -, *, /):");

// let result = '';

// switch (op) {
//     case "+":
//         result = a + b;
//         break;
//     case "-":
//         result = a - b;
//         break;
//     case "*":
//         result = a * b;
//         break;
//     case "/":
//         result = b !== 0 ? a / b : "Error Division by zero";
//         break;
//     default:
//         result = "Invalid operator";
// }
// if (result) {
//     console.log("Result = " + result);
// }

// ====================================