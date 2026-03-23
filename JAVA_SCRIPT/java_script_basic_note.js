// keywords - reserved words - if, function, var, let, const, try, catch, for etc...
// variables - containers to store data - naming - camelCase, 
// Syntax - Syntax means the rules of writing code correctly in a programming language.
// camel case - studentTotalMark // pascal case - StudentTotalMark // snake case - student_total_mark 
// Identifier - Identifiers are names that you give to things in a programming language.
// Scope - Scope in JavaScript means where a variable can be accessed in your code.
// Synchronous - One task runs at a time, step-by-step.
// Asynchronous - Multiple tasks can run without waiting.
// Hoisting - JavaScript moves declarations to the top of their scope before executing the code.

// var username; // declare 

// username = "Tom"; // Initialize

// var x = 10; //declared & Initialize 

// var age = 20;

// username = "Jerry"; // Re-assign 

// var username = "John"; //Re-declare 

// // ES6 - 2015 - let, const 


// let y;

// y = 20;

// y = 30;

// // let y = 50;

// const z = 400;
// z = 500;

// const z = 600;


// function sampleFn(){
//     var x = 10;
//     console.log(x);
// }

// sampleFn();

// {
//     var x = 10
// }

// console.log(x);

// console.log(x);

// var x = 10;


// function sampleFn(){

    
//     console.log(z);

//     var z = 10;



// }


// console.log(z);


// console.log(x);

// let x = 10; // temporal dead zone 


// statement // definition

// sampleFn();

// function sampleFn(){
//     console.log("Fn invoked!");
    
// }


// sampleArrowFn();

// //Fn expression - this 
// var sampleArrowFn = ()=>{
//     let x = 10;
//     console.log("arrrow");
// }


// function sampleFn(x, y){
//     console.log(x);
//     // console.log(y);
//     y();
// }

// sampleFn(10, () => {
//     console.log("Inside callback");
    
// });

// {state:'pending/fulfilled/rejected',result:''}
// let products = fetch("http://www.mybackend.com/api/v1/products").then((res) => res.json()).then((data) => data) // [{},{}]

// products.map((a)=>{
//     console.log(a);
    
// });

// console.log("dadadaddadadsd");


// async function samppleFn(){

//     let products = await fetch("fsdfsfsfs");
//     let results = await products.json();



//     return results;
// }

// samppleFn().then((products) => );

// let product = {productName:"Sample 01", productPrice:100, productDescription:"Sample 01 desc", productPhoto:''};

// // console.log(product.productName);

// // console.log(product.productPrice);

// // product.id = 1;

// console.log(product);

// let products = [ 
//     {productName:"Sample 01", productPrice:100, productDescription:"Sample 01 desc", productPhoto:'', id:1},
//     {productName:"Sample 02", productPrice:200, productDescription:"Sample 02 desc", productPhoto:'', id:2},
//     {productName:"Sample 03", productPrice:100, productDescription:"Sample 03 desc", productPhoto:'', id:3},
// ];

// products.forEach((product)=> console.log(product.productPrice));

// products.map((product, index) => )

// const product = products.find((pr)=> pr.id === 2);

// console.log(product);


let product = {productName:"Sample 01", productPrice:100, productDescription:"Sample 01 desc", productPhoto:'', id:1};

let product2 = {...product};

// const productName = product.productName;
// const productDescription = product.productDescription;
// const productPrice = product.productPrice;

// const {productName, productPrice, productDescription, id} = product;

let arr = [10,20,30];

// const [a,r,p] = arr;

let arr2 = [...arr];



// ---------------------------------------------------------------------------------------------------------------------------
// | Feature                        | **var**                 | **let**               | **const**                |
// | ------------------------------ | ----------------------- | --------------------- | ------------------------ |
// | Scope                          | Function scoped         | Block scoped          | Block scoped             |
// | Hoisting                       | Yes (value = undefined) | Yes (but TDZ → error) | Yes (but TDZ → error)    |
// | Re-declare                     | ✔ Allowed               | ❌ Not allowed         | ❌ Not allowed            |
// | Re-assign                      | ✔ Allowed               | ✔ Allowed             | ❌ Not allowed            |
// | Initial value required         | ❌ No                    | ❌ No                  | ✔ Yes                    |
// | Part of global `window` object | ✔ Yes                   | ❌ No                  | ❌ No                     |
// | Use case                       | Old JS, avoid using     | Normal variables      | Constants (fixed values) |
// -------------------------------------------------------------------------------------------------------------------------