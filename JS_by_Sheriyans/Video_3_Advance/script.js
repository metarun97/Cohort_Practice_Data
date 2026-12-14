//! Scopes,Execution context and closures:-

//* Functional scopes:-

// EG1:-
function abc() {
 var a = 10;
}

console.log(a);          // a isn't defined
