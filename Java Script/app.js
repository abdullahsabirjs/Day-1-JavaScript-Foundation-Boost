// {
//   let a = 5;
//   const b = 10;
// }
// console.log(typeof a);       

// // normal function
// function add(a, b) { return a + b; }

// // arrow function
// const addArrow = (a, b) => a + b;
// console.log(addArrow(2,3)); // 5

// // single param — you can omit parens
// const sq = x => x * x;

// const obj = {
//   value: 10,
//   normal: function() {
//     console.log(this.value); 
//   },
//   arrow: () => {
//     console.log(this.value); 
//   }
// };
// obj.normal();
// obj.arrow();



// const name = "Ali";
// const score = 95;
// const msg = `Hello ${name}, your score is ${score}!
// Congrats!`; 
// console.log(msg);


// const person = { name: "Sara", age: 18, city: "Karachi" };
// const { name, age } = person;
// console.log(name, age); 

// // default and rename:
// const { city: hometown, country = "Pakistan" } = person;
// console.log(hometown, country);

// const arr = [1,2,3];
// const [first, second] = arr;

// // Spread for arrays
// const a = [1,2];
// const b = [3,4];
// const merged = [...a, ...b]; 

// // Spread for objects
// const o1 = {x:1};
// const o2 = {y:2};
// const mergedObj = {...o1, ...o2}; 

// // Rest in function params
// function sum(...nums) {
//   // nums is an array of all args
//   return nums.reduce((s, n) => s + n, 0);
// }
// console.log(sum(1,2,3)); // 6

// // Rest in destructuring
// const [first, ...rest] = [10,20,30];
// console.log(first, rest); 


// const a = {x:1, y:2};
// const b = {y:10, z:3};
// const c = {...a, ...b}; 


// // 1) Add two numbers using arrow function
// const add = (a, b) => a + b;

// // 2) Merge 2 arrays using spread operator
// const mergeArrays = (arr1, arr2) => [...arr1, ...arr2];

// // 3) Extract properties using object destructuring
// const getUserSummary = (user) => {
//   // user is an object like {name, age, city}
//   const { name, age, city } = user;
//   return `${name} is ${age} years old and lives in ${city}.`;
// };

// console.log(add(4, 5)); // 9
// console.log(mergeArrays([1,2], [3,4])); 
// console.log(getUserSummary({name: "Amina", age: 14, city: "Lahore"}));


// function scopeTest() {
//   if (true) {
//     let x = "I am inside";
//     const y = "const here";
//     var z = "var leaks";
//   }
//   console.log(typeof x); 
//   console.log(typeof y); 
//   console.log(z);        
// }
// scopeTest();


// const counter = {
//   count: 0,
//   incNormal: function() {
//     setTimeout(function() {
//       this.count++; // this is not counter => NaN or error
//       console.log("normal:", this.count);
//     }, 10);
//   },
//   incArrow: function() {
//     setTimeout(() => {
//       this.count++; // arrow uses counter's this => works
//       console.log("arrow:", this.count);
//     }, 10);
//   }
// };
// counter.incNormal(); 
// counter.incArrow(); 