//! Scopes,Execution context and closures:-

//?+++++++++++++++++++++++++++++++++++++++++++++++++++++[    SCOPES IN JAVASCRIPT    ]+++++++++++++++++++++++++++++++++++++++++++++

//^ Global scope:-

// var a = 20;
// console.log(a);

//* Note-> Poore code me kahe bhi use kia ja sakta hai ye variabe.


//^ Functional scopes:-

// function abc() {
//  var a = 10;
// }

// console.log(a);          // a isn't defined

//* Note-> Sirf function me kahe bhi use kia ja sakta hai ye variabe.


//^ Block scopes:-

// {
//  let a = 10;
//  console.log(a);
// }

//* Note-> Sirf is block means {} curly braces me kahe bhi use kia ja sakta hai ye variabe.



//?+++++++++++++++++++++++++++++++++++++++++++++++++++++[   EXECUTION CONTEXT IN JAVASCRIPT    ]+++++++++++++++++++++++++++++++++++++++++++++


//* Note-> Jab bhi koi variable ya function likha jayega to vo sabse pehle execution context banayega jo two phases me complete hota hai.

//* 1- Memory creation phase
//* 2- Code execution phase

//?+++++++++++++++++++++++++++++++++++++++++++++++++++++[DYNAMIC & LAXICAL SCOPING IN JAVASCRIPT ]+++++++++++++++++++++++++++++++++++++++++++++

//* Note-> In JS we use laxical scoping.

//* Laxical Scoping-> Is scoping me aap kaha par physically available ho ye poori tarha depend krta hai ki aap kya access kar paaoge.

// function abc() {
//  let a = 10;

//  function def() {
//   console.log(a);
//  }
// }

// Note-> We can access a from line number 49 to 55 because our abc function cover the scope from 49 to 55th line.

//* Dynamic Scoping-> Is scoping me kaha se call kr rahe ho uspe depend krega ki kya value milegi.

// let a = 12;

// function abc() {
//  console.log(a);
// }

// function def() {
//  abc();
// }

// def();

//?+++++++++++++++++++++++++++++++++++++++++++++++++++++[CLOSURES IN JAVASCRIPT ]+++++++++++++++++++++++++++++++++++++++++++++

//* Closures -> Closures hote hain koi function jo parent function ke andar ho or andar wala function return ho raha ho and returning funtion apne parent function ke variables ko access kar sake.

// function abc() {
//  let a = 10;
//  return function () {
//   console.log(a);
//  }
// }

//?+++++++++++++++++++++++++++++++++++++++++++++++++++++[PRIVATE COUNTER IN JAVASCRIPT ]+++++++++++++++++++++++++++++++++++++++++++++

// function countForMe() {
//  let c = 0;
//  return function () {
//   c++;
//   console.log(c);
//  }
// }

// let fn1 = countForMe();
// fn1();
// fn1();
// fn1();
// let fn2 = countForMe();
// fn2();
// fn2();
// fn2();
// fn2();
// fn2();

//?+++++++++++++++++++++++++++++++++++++++++++++++++++++[ENCAPSULATION IN JAVASCRIPT ]+++++++++++++++++++++++++++++++++++++++++++++

// function abc() {
//  let click = 0;
//  return function () {

//   if (click < 5) {
//    click++;
//    console.log(`Click ${click} times.`)
//   } else {
//    console.error(`Limit exceeded try after some time.`);
//   }
//  }
// }

// let fn = abc();
// fn();
// fn();
// fn();
// fn();
// fn();
// fn();

