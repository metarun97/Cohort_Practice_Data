//^  Print variables:-

// const amount = 5000;

// const updatedAmount = amount + 500;

// console.log(amount);

// console.log(updatedAmount);

// const name = "hye";   // String type variable

// console.log(name);

//^ Variable keywords behaviour :-

//* var keyword:-

// var a = 10;

// var  a = 30;   // possible

// a = 50         // possible

// console.log(a);

//& let keyword:-

// let a = 10;

// let  a = 30;   // not possible

//  a = 30;       // possible

// console.log(a);

//& const keyword:-

// const a = 10;

// const  a = 30; // not possible

//  a = 30;       // not possible

// console.log(a);


//^ Variables behaviour as for scoping :-


// {
//  var a = 10;
// }

// console.log(a);   // a = 10

// {
//  let a = 10;
// }

// console.log(a);   // a isn't defined

// {
//  const a = 10;
// }

// console.log(a);   // a isn't defined

//^ Datatypes in JS:-

//& Premetive datatypes:-

//*Numbers:-

// let container = 25;
// console.log(container);


//*String:-

// let container1 = "hello";
// let container1a = 'hey';
// let container1b = `watsp`;
// console.log(container1);
// console.log(container1a);
// console.log(container1b);


//*Boolean:-

// let container2 = true;
// let container2a = true;
// console.log(container2);
// console.log(container2a);


//*Null:-

// let container3 = null;
// console.log(container3);


//*Undefined:-

// let container4 = undefined;
// console.log(container4);


//*Symbol:-

// let container5 = Symbol(name);
// console.log(container5);


//*BigInt:-
// let container6 = 213261312378n;
// console.log(container6);


//& Non-Premetive/Reference datatypes:-

//* Arrays:-

// const nums = [23, 45, 76, 81];
// console.log(nums);


//* Objects-

// const student1 = {
//  name: "Tarun",
//  age: 29,
//  city: "Bulandshahr",
//  state: "UP",
// }

// console.log(student1.age);
// console.log(student1.city);
// console.log(student1.name);
// console.log(student1.state);

// const student2 = {
//  name: "Manish",
//  age: 27,
//  city: "Ghaziabad",
//  state: "UP",
// }

// let students = [student1, student2];
// console.log(students);

//& Update the refrences:-

//* For objects:-

// const student1 = {
//  name: "Tarun",
//  age: 29,
//  city: "Bulandshahr",
//  state: "UP",
// }

// console.log(student1);

// student1.age = 31;

// console.log(student1);

//* For arrays:-

// const fruits = ["apples", "bananas", "grapes", "oranges"];

// fruits[2] = "berries";
// console.log(fruits);


//& Difference between Premetive and refrences datatypes is JS:-

//* Objects:-

// const user = {
//  name: "Rohan",
//  age: 25,
//  address: "Indrapuri",
// };


// const employee = { ...user };

// employee.name = "Karan";

// console.log(user);
// console.log(employee);

//* Arrays:-

// let arr = [true, "hey", 25, undefined];

// let arr1 = [...arr];

// arr1[1] = "hello";

// console.log(arr1);
// console.log(arr);


//^ Operators in JS:-

//& Arithmatic operators:-

//* Addition and concatination:-

// console.log(12 + 20);          // Yaha Addition hua h
// console.log(21 + "23");        // Yaha concatination hua h

//* Substraction:-

// console.log(23-12);

//* Multiplication:-
// console.log(2*5);

//* Devision:-
// console.log(24/12);

//* Substraction:-
// console.log(25/12);            // 1 reminder bachega

//* Power:-
// console.log(5**2);

//* Post increment:-

// let a = 25;
// a++;
// console.log(a);

//* Pre increment:-

// let a = 25;
// ++a;
// console.log(a);


//& Assignment operators:-

// let a = 10;

// a = a + 10;
// a += 10;
// console.log(a);

//? Note -> Same as this all doint it'a behaviour.


//& comparison operators:-

//*  Value check operator:-
// console.log(25 == "25");        // true

//* More stricter (value + datatype) operator:-
// console.log("22" === 22);      // false

//* Comparison as not operator with value:-
// console.log(25 != "25");       // false

//* Comparison as not operator with (value and datatype):-
// console.log(25 !== "25");      // true

//* Greater than:-
// console.log(25 > 10);         // true

//* Less than:-
// console.log(2 < 10);          // true

//* Greater than equal to operator:-
// console.log(10 >= 10);        // true

//* Less than equal to operator:-
// console.log(10 <= 15);        // true



//& Logical operators:-

//* && operator:-
// console.log("hey" && "hello");  // inme dono chaiye hi chiaye

//* || operator:-
// console.log("hey" || "hello");  // inme se koi ek hi kaafi h jo chiaye

//* ! operator:-
// console.log(!true);             // true na ho means false ho

// console.log(!false);            // false na ho means true ho

//& Turnary operators:-

// const a = 10;

// const value = a > 10 ? `Greater then a ${a}` : `Less then a ${a}`;
// console.log(value);


//^ Functions in JS:-

// function greet(){
//  console.log("Good evening...");
// }

// greet();
// greet();
// greet();
// greet();

//& Parameters and arguments:-

// function sum(a, b, c) {
//  console.log(a + b + c);
// }
// sum(89, 56);   // NaN because it take c value undefined so give a proper value to the c variable

//^ Types of function is JS:-

//* Function expression:-
// function abc() {
// code...
// }


//* Function statement:-
// const abc = function () {
// code...
// }

//* Anonymous Function:-
// function() {
// code...
// }

//* Arrow/Fat Arrow function:-
// const abc = () => {
// code...
// }


//& Return in functions:-

// function greet(age) {
//  if (age > 18) {
//   return 'You can vote.';
//  } else {
//   return "You can't vote";
//  }
// }

// const res = greet(25);
// console.log(res);


//^ Loops in JS:-

//*For loop:-

// for (start; end / condition; change) {
// code
// }


//* use as example:-

//*  basic use:-
// for (let i = 0; i < 10; i++) {
//  console.log('hello');
// }


//* use on aaray:-
// let friends = ["Manish", "Tarun", "Utkarsh", "Anuj", "Mohit"];
// for (let i = 0; i < friends.length; i++) {
//  console.log(friends[i]);
// }

//*While loop:-

//? Syntax:-
// initialization outside the loop

// while (condition) {
//  code
//  change
//  }


//* use as example:-
// let a = 0;

// while (a < 10) {
//   console.log(a);
//   a++;
//  }


//*do While loop:-

//? Syntax:-

// initialization outside the loop
// do {
//  code
//  change
// } while (condition)


//* use as example:-
// let a = 11;
// do {
//  console.log(a);
//  a++;
// } while (a < 10)


//& Break and continue:-

//* Break in JS:-

// for (let i = 0; i < 10; i++) {
//  if (i === 5) {
//   break;
//  }
//  console.log(i);
// }

// * Continue in JS:-

// for (let i = 0; i < 10; i++) {
//  if (i === 5) {
//   continue;
//  }
//  console.log(i);
// }


//^ Higher order function:-

//* With returning a function inside it:-
// function hof() {
//  return function () {
// console.log("Function inside Higher order function")
//  }
// }

// let hofRes = hof();
// // console.log(hofRes);
// hofRes();


//* With passing a function as an argument inside it:-
// function hof(cbf) {
//  console.log(cbf);
//  cbf();
// }

// hof(function () {
//  console.log("Callback function")
// })


//& Rest operator:-

// function abc(a, b, ...rest) {
//  console.log(a, b, rest)
// }
// abc(12, 51, 20, 80, 74)


//^ Some methods of aaray:-

//* forEach method:-
// const users = [
//  { id: 1, name: "Rahul", age: 22, email: "rahul@gmail.com" },
//  { id: 2, name: "Aman", age: 25, email: "aman@gmail.com" },
//  { id: 3, name: "Priya", age: 21, email: "priya@gmail.com" },
//  { id: 4, name: "Rohit", age: 28, email: "rohit@gmail.com" },
//  { id: 5, name: "Sneha", age: 23, email: "sneha@gmail.com" },
//  { id: 6, name: "Vikas", age: 26, email: "vikas@gmail.com" },
//  { id: 7, name: "Neha", age: 24, email: "neha@gmail.com" },
//  { id: 8, name: "Karan", age: 27, email: "karan@gmail.com" },
//  { id: 9, name: "Anjali", age: 20, email: "anjali@gmail.com" },
//  { id: 10, name: "Arjun", age: 29, email: "arjun@gmail.com" }
// ];

// users.forEach(user => {
//  console.log(user.name, user.age, user.email);
// })



//* Map method:-
// const users = [
//  { id: 1, name: "Rahul", age: 22, email: "rahul@gmail.com" },
//  { id: 2, name: "Aman", age: 25, email: "aman@gmail.com" },
//  { id: 3, name: "Priya", age: 21, email: "priya@gmail.com" },
//  { id: 4, name: "Rohit", age: 28, email: "rohit@gmail.com" },
//  { id: 5, name: "Sneha", age: 23, email: "sneha@gmail.com" },
//  { id: 6, name: "Vikas", age: 26, email: "vikas@gmail.com" },
//  { id: 7, name: "Neha", age: 24, email: "neha@gmail.com" },
//  { id: 8, name: "Karan", age: 27, email: "karan@gmail.com" },
//  { id: 9, name: "Anjali", age: 20, email: "anjali@gmail.com" },
//  { id: 10, name: "Arjun", age: 29, email: "arjun@gmail.com" }
// ];

// const resUsers = users.map(user,index => {
//  return user.name;
// })

// console.log(resUsers);

//* filter method:-
// const users = [
//  { id: 1, name: "Rahul", age: 22, email: "rahul@gmail.com" },
//  { id: 2, name: "Aman", age: 25, email: "aman@gmail.com" },
//  { id: 3, name: "Priya", age: 21, email: "priya@gmail.com" },
//  { id: 4, name: "Rohit", age: 28, email: "rohit@gmail.com" },
//  { id: 5, name: "Sneha", age: 23, email: "sneha@gmail.com" },
//  { id: 6, name: "Vikas", age: 26, email: "vikas@gmail.com" },
//  { id: 7, name: "Neha", age: 24, email: "neha@gmail.com" },
//  { id: 8, name: "Karan", age: 27, email: "karan@gmail.com" },
//  { id: 9, name: "Anjali", age: 20, email: "anjali@gmail.com" },
//  { id: 10, name: "Arjun", age: 29, email: "arjun@gmail.com" }
// ];

// const resUsers = users.filter(user => {
//  return user.name === "Rohit";
// })

// console.log(resUsers);

//* reduce method:-

// const nums = [24, 51, 87, 96, 75, 24, 36, 78];

// const res = nums.reduce((acc, val) => {
//  return acc + val
// }, 0)
// console.log(res);


//^ Closures in JS:-

// function outer() {
//  let a = 10;
//  return function () {
//   console.log(a);
//  }
// }

// let res = outer();
// res();


//^ Asynchronous JS:-

// console.log("hey");

// let a = 90;

// setTimeout(() => {
//  console.log("hello");       // Ye code 5 seconds baad console le dikhega
// }, 5000);

// console.log(a);

// function abc(){
//  console.log("byy");
// }
// abc();
