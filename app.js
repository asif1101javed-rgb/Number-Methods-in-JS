// IN PLUS


//var a = 67.90;
//console.log(Math.round(a)); // 67 (5 or greater then 5)
//console.log(Math.ceil(a));  // 67 (1 or )
//console.log(Math.floor(a)); // Exact Same

/* ------------------------------------------------------------------- */

// IN MINUS

//var a = 67.90;
//console.log(Math.round(a)); // 67 (5 or greater then 5) -68
//console.log(Math.ceil(a));  // 67 (1 or ) -67
//console.log(Math.floor(a)); // 67 - 68


/* -------------------------------------------------------------------- */

// IN RANDOM

// var a = (Math.random()*11);
// var b = 3;

// console.log(a);
// for(var i = 0  ; i < 3 ; i++){
//     var UserInput = prompt("Enter a Number to Guess");

// if(i==1 && UserInput==a){
//     alert("Congratulations! You Won First Time");
//     break
// }
// else if(i==2 && UserInput==a){
//     alert("Congratulations! You Won Second Time");
//     break
// }
// else if(i==3 && UserInput==a){
//     alert("Congratulations! You Won Third Time");
// }
// else{
//     alert("You Loss");
// }
// }



/* ---------------------------------------------------------- */

// EXAMPLE FOR RANDOM NUMBER

// var genNumber = Math.floor(Math.random() * 11);  
// var chance = 3;
// for (var i = 0; i < 3; i++) {
//   var userInput = +prompt("Enter Number Between 1 to 10" + "\n" + genNumber);
//   if (genNumber == userInput) {
//     alert("Congratulations! You Win The Match" + " Chance Left : " + (chance - 1));
//     break;
//   } else {
//     chance--;
//     if (i == 2) {
//       alert("We are Sorry! You loss The Match");
//     } 
//     else {
//       alert("Please Try Again");
//     }
//   }
// }


/* ----------------------------------------- */

//var number = 25;
//console.log(Math.sprt(number)) ; // Square Nakalta Hai

//var number = 27;
//console.log(Math.cbrt(number)); // Cube Nikalta Hai

//var number = 27;
//console.log(Math.pow(number(2,5))); // Power NAkalta Hai

/* ------------------------------------------------------ */

// POWER

// var userInput1 = +prompt("Enter a Number to get it's Power");
// var userInput2 = +prompt("Enter Time for get Power");

// alert( "Answer of " + userInput1 +" Power "+ userInput2 + " is : " + Math.pow(userInput1,userInput2));


// DATE
// var date = new Date();
// New  Constructor Memory Space  Create Object
// document.write(date);


// MONTH

// var date = new Date();
// console.log(date)
// console.log(date.getMonth())


/* ---------------------------------------- */

// TASK

// var date = new Date().toString;
// document.write("Day is : " +date.toString().slice(0,3));
// document.write("<br>")
// document.write("Month is : " +date.toString().slice(3,7));
// document.write("<br>")
// document.write("Year is : " +date.toString().slice(11,15));


/* --------------------------------------------------- */

// var date = new Date();
// console.log(date.toLocaleTimeString());
// console.log(date.getHours() + " : " + date.getMinutes() + " : " + date.getSeconds() + " : " + date.getMilliseconds() );

/* ------------------------------------------------------- */

// var date = new Date("20 Nov 2011");
// console.log(date)

/* --------------------------------------------------------- */

// var dateInput = prompt("enter your date of birth");
// var monthInput = prompt("enter your month of birth");
// var yearInput = prompt("enter your year of birth");
// var date = new Date(dateInput +" " + monthInput +" "+yearInput);
// console.log(date.toString().slice(0,3));
