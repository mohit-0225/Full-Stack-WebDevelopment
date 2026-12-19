// console.log("Hello")
// console.log("1.Hello")
// console.log("2.Hello")
// console.log("3.Hello")
// console.log("4.Hello")

//  console.log(1+3)
//  console.log(0.1+0.3)
//  console.log(10%3)

// console.log(typeof(1))
// console.log(typeof('1'))
// console.log(typeof(true))
// console.log(true)
// console.log(typeof('true'))

// console.log(true + '0.5')
// console.log(true +0.5)

// console.log('10'+10)

// console.log('10'-10)
// console.log('10'*10)
// console.log('10'/10)

//   if string value is numeric and use with erithmatic optater then
// it exicute tha arithmatic opraton accept + bcz if we use + in concate tha string

// java script automatically conver tha '10' in to number when use -,*,/ in to.

// console.log(typeof('10'))
// console.log(typeof('true'))

// console.log('true'+10)

// console.log('true'-10) |
// console.log('true'*10) |- NaN Not a number
// console.log('true'/10) |

// console.log(typeof(NaN)) // number

// console.log('2500'/'5')
// console.log('2500'/'ten') // NaN Not a number
// ===========================================================

// variable - is an identifier which is used to store the data in memory.

// -- all veriable is an identifear
// -- but not all identifear is a variable

// =====================
//  veriable declaration
// =====================

// ----
// 21-11-2026
// ----

// variable  - is an identifier that can store information
// -- variable is identifier
//  identifier is not variable

// int a;
// int a = 10 ;

// variable can be declare in js using 'var' , 'let', 'const'

// var x;
// var y =10;
// var z =20;

// console.log(y+z);
// x=y+z;
// console.log(x);
// console.log(typeof(x));

// console.log(y+z);

// String in JS

// using  singlequote ''
// using  doublequote ""
// using  backtick `` -> use in paragraph - Template literal

// var str1 = "hello, we `are learning` JS,                  'JS is an amzing language' for development."
// var str2 = `hello, we are "learning" JS,
// 'JS is an amzing language'
// for development.`
// console.log(str1)
// console.log(str2)

// console.log("x = ${y+z}")
// console.log('x = ${y+z}')
// console.log(`x = ${y+z}`)

// var x;
// console.log(x) //undefined

// ----------- Data Type -----------

// console.log(typeof "Hello")          // String
// console.log(typeof 100)              //number
// console.log(typeof 100.50)           //number
// console.log(typeof true)             //boolean
// console.log(typeof undefined)        //undefined
// console.log(typeof null)             //object
// console.log(typeof [])               //object
// console.log(typeof (()=>{}))         //function
// console.log(typeof {})               //object
// console.log(typeof NaN)              //Number
// console.log(typeof 100373289478957437528534752938724)                  //number
// console.log(typeof 100373289478957437528534752938724n)                  //bigint

// 'var' , 'let', 'const

// var x=10;
// {
//     var x=20;
//     console.log(x)
// }
// console.log(x)
//
// let x=10;
// {
//     let x=20;
//     console.log(x)
// }
// console.log(x)

// --------------

// var x=10;
// var x=20;

// console.log(x);

// let x=10;
// let x=20;

// console.log(x);

// --------------

// console.log(x)
// var  x;
// x=10

// console.log(x)
// let  x;
// x=10 // Cannot access 'x' before initialization

// ------------------

// let - const

// const X_CONST = 100;
// X_CONST = 101; //Assignment to constant variable.
// console.log(X_CONST)

// ------------------------
// null, NaN, undefined

// let x = 10;
// let y = '10';
// console.log(x==y)
// console.log(x===y)

// console.log(typeof undefined) //
// console.log(typeof null)      // empty
// console.log(typeof NaN)       //

// console.log(undefined ==undefined) //t
// console.log(undefined ===undefined) //t

// console.log(undefined == null)  //t
// console.log(undefined === null) //f

// console.log(undefined ==  NaN)   //f
// console.log(undefined === NaN)   //f

// console.log(null == null)   //t
// console.log(null === null)  //t

// console.log(null == NaN)  //f
// console.log(null === NaN) //f

// console.log(NaN == NaN)     //f
// console.log(NaN  === NaN)   //f

// ----------
// 23-11-2026
// ----------

// Array - The Array object, as with arrays in other programming languages, enables storing a collection of multiple items under a single variable name.

// []
// index start from 0

// let arr  = [];

// console.log(typeof arr);
// console.log(arr);

// let arr1  = [1,2,'three',4.0,5.0,'six','SEVEN',8,9,'TEN'];
// console.log(arr1);
// console.log(arr1[0]);
// console.log(arr1[3]);
// console.log(typeof arr1[3]);
// console.log(typeof arr1[5]);

// console.log(arr1.length); //length - property

// let arr1  = [10,20,30,40,50,60,70];

// console.log(arr1)
// console.log(arr1.length)

// console.log(arr1[9])
// arr1[9] = 100
// arr1[90] = 1000

// arr1[7] = undefined;
// console.log(arr1)
// console.log(arr1[7]==arr1[8])
// console.log(arr1[7]===arr1[8])
// console.log(arr1.length)

// arr1['10'] = 100
// arr1['a'] = 121
// arr1['b'] = 131
// console.log(arr1['b'])
// console.log(arr1)
// console.log(arr1.length)

//
// let arr1 = [];

// for(let i=0;i<10;i++)
// {
//     arr1[i] = i*10+10
// }

// console.log(arr1[9])
// console.log(arr1[-3])

// -------------------------------------
//           array function
// -------------------------------------

// insert ->    push()  insert - Rear     unshift() insert - Front

// delete ->    pop()       shift()

// let arr1  = [30,40,50,60,70];

// push()
// push(element1)
// push(element1, element2)
// push(element1, element2, /* …, */ elementN)

// console.log(arr1)
// arr1.push() //no change
// arr1.push(80)
// arr1.push(90)
// arr1.push(80,90)
// arr1.push(80,90,100)

// arr1.unshift(20)
// arr1.unshift(10)
// arr1.unshift(10,20)
// console.log(arr1)

// console.log(arr1)
// arr1.pop()
// arr1.pop()
// arr1.shift()
// arr1.shift()
// console.log(arr1)

// -------
// delete - property
// -------

// let arr1  = [30,40,50,60,70];
// console.log(arr1)
// console.log(arr1.length)

// delete arr1[0]
// delete arr1[1]

// console.log(arr1)
// console.log(arr1.length)

// ------------------
// IMP - 24-11-2026
// ------------------

//  veard part of array in js only
// ---------------------------------

// let arr1 = [100]

// console.log(typeof([]));
// console.log(typeof(" "));

// console.log(arr1);

// console.log(false == " ") // true
// console.log([] == " ") //object empty - null
// console.log(0 == " ")
// console.log([] == 0 )
// console.log([] == false )

// console.log( 0 == "0" )
// console.log([] == 0 )

// console.log([] == "0" )

//

// ---------------------

// let arr1 = [0];

// console.log(arr1[0] == " ")
// console.log(0 == " ")

// console.log(arr1[0] === " ")

// ----------------------------------------
// splice
// ----------------------------------------
// The splice() method of Array instances changes the contents of an array by removing or replacing existing elements and/or adding new elements in place.

// splice(start)
// splice(start, deleteCount)
// splice(start, deleteCount, item1)
// splice(start, deleteCount, item1, item2)
// splice(start, deleteCount, item1, item2, /* …, */ itemN)

// -->
//  0   1   2   3   4   5   6   7   8   9
//  10  20  30  40  50  60  70  80  90  100
//  -10 -9  -8  -7  -6  -5  -4  -3  -2  -1

// let arr1 = [10,  20,  30,  40,  50,  60,  70,  80,  90,  100];

// console.log(arr1);
// arr1.splice(5)
// arr1.splice(8)
// console.log(arr1);
// arr1.splice(2)
// arr1.splice(-3)
// arr1.splice(-8)

// arr1.splice(3,2)
// arr1.splice(5,3)
// arr1.splice(-4,3)
// arr1.splice(-9,8)
// arr1.splice(-9,-1)

// arr1.splice(2,3,101)
// let arr2 = arr1.splice(2,3,101,201,301,401)

// console.log(arr1);
// console.log(arr2);
// ---------------------

// ----------------------------------------
// slice
// ----------------------------------------

// The slice() method of Array instances returns a shallow copy of a portion of an array into a new array object selected from start to end (end not included) where start and end represent the index of items in that array. The original array will not be modified.

// slice()
// slice(start)
// slice(start, end)

// let arr = [10,  20,  30,  40,  50,  60,  70,  80,  90,  100];

//Deep Copy
// // let arr1 = arr;  ///aliasing --
// // let arr2 = arr;

//Shallow Copy
// let arr1 = [...arr];
// let arr2 = [...arr];

// let arr1 = arr.slice()
// let arr2 = arr.slice()

// console.log(`--------Befor-----------`)
// console.log(`OGArray : ${arr}`)
// console.log(`Array 1 : ${arr1}`)
// console.log(`Array 2 : ${arr2}`)

// arr1.pop();
// arr1.pop();
// arr2.push(1000);
// arr2.push(2000);
// arr2.push(3000);

// console.log(`--------After-----------`)
// console.log(`OGArray : ${arr}`)
// console.log(`Array 1 : ${arr1}`)
// console.log(`Array 2 : ${arr2}`)

//  0   1   2   3   4   5   6   7   8   9
//  10  20  30  40  50  60  70  80  90  100
//  -10 -9  -8  -7  -6  -5  -4  -3  -2  -1

// let arr = [10,  20,  30,  40,  50,  60,  70,  80,  90,  100];

// let arr1 = [];
// console.log(`OGArray : ${arr}`)
// arr1  = arr.slice(2)
// arr1  = arr.slice(5)
// arr1  = arr.slice(2,8) // end is not included in slice
// arr1  = arr.slice(2,-2)
// arr1  = arr.slice(-7,7)
// console.log(`Array 1 : ${arr1}`)

//  from mdn self study

// at()
// -------------

// let arr =[1,22,43,56,43,12,87]

// let index = 2;

// console.log(`${arr.at(index)}`)

// output - 43

// -----------------------------------------

// concat()
// --------------

// let arr=['a','b','c']
// let arr2=['d','e','f']

// console.log(arr.concat(arr2))

// output - a,b,c,d,e,f

// -----------------------------------------

// copyWithin()
// --------------

// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// let arr2 = arr.copyWithin(0, 5, 8);

// console.log(arr2);

// output - 6,7,8,4,5,6,7,8,9,10

// -----------------------------------------

// fill()
// -----------

// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// console.log(`${arr.fill('f',2,5)}`)

// out put - 1,2,f,f,f,6,7,8,9,10
//
// -----------------------------------------

// find()
// ------------

// let arr =[1,22,54,65,21,4,87]

// console.log(`${arr.find((element)=>{return element > 40})}`)

// first element that setisfy tha condition will be return

// output - 54

// -----------------------------------------

// findIndex()
// ---------------

// let arr =[1,22,54,65,21,4,87]

// console.log(`${arr.findIndex((element)=>{return element > 40})}`)

// first  in dex number of element that setisfy tha condition will be return

// output - 2

// -----------------------------------------

// findLastIndex()
// -----------------

// let arr =[1,22,54,65,21,4,87]

// console.log(`${arr.findLastIndex((element)=>{return element > 40})}`)

// return tha  index of last element that match tha condition and retuen index number of that element .

// output - 3

// -----------------------------------------

// flat()
// ------------

// it will concate tha sub array and retun in tha new array and it will not change tha original array
//  and in paramiter we can write how many sub array we want to cincate in tha new array

// const arr1 = [0, 1, 2, [3, 4]];

// console.log(arr1.flat());
// // expected output: Array [0, 1, 2, 3, 4]

// const arr2 = [0, 1, [2, [3, [4, 5]]]];

// console.log(arr2.flat());// only concate first array
// // expected output: Array [0, 1, 2, Array [3, Array [4, 5]]]

// console.log(arr2.flat(2)); // only concate first 2 array
// // expected output: Array [0, 1, 2, 3, Array [4, 5]]

// console.log(arr2.flat(Infinity)); // concate all  sub array
// // expected output: Array [0, 1, 2, 3, 4, 5]

// -----------------------------------------

// includes()
// -----------

// if element exist then retun true otherwish false

// let arr = [1,2,3,4,5,6,7,8,9,10]

// console.log(`${arr.includes(10)}`)

// output- true

// -----------------------------------------

// indexOf()
// --------------

// retun index number of element

//  let arr = [1,2,3,4,5,6,7]

//  console.log(`${arr.indexOf(3)}`)

//  output= 2
// -----------------------------------------

// reverse()
// -------------

//retun reverse array

// let arr=[1,2,3,4,5,6,7,8,9,10]

// console.log(`${arr.reverse()}`)

// output = 10,9,8,7,6,5,4,3,2,1

// ---------------------------------------------

// ---------------
//   function
// ---------------

// function  mens busness Logic

// from ES 13 there are following type of function in js

// 1. named function
// 2. * anonymous function
// 3. * rest parameter  in function ( arrow function)
// 4. default parameter in function
// 5. optional parameter in function
// ----- advanced function------------
// 6. generators function
// 7.constructor function
// IIFE - (Immediately Invoked Function Expression)

// ---------------
// named function
// ---------------

//  function with tha particuler name called as named function
//  there two things in function - 1. function definition  2. function calling

// function functionName(parameter1, parameter2, parameter3)
//   {
//     // bussness logic
//  return value
//   }
//

// ---------- function calling ---------------

// functionName(argument1, argument2, argument3...N);

//exmpl

// function myfunc()// function definition
// {
//     console.log("Hello, I am named function")
// }
// myfunc() //function calling

// -------------------------------------------------------------------
// example of simpal intrust using named function

// function intrust()
// {
//       let p = 1000;
//       let r = 5;
//       let n = 2;
//       let intrust ;
//       intrust = p * r * n / 100;
//      return intrust;
// }
// console.log(` Simpal Intrust = ${intrust()}`)

// ---------------------------------------------------------------

// example of total of 1 to 10  using named function

// function total()
// {
//       let sum = 0;
//       for(let i = 1; i <= 10; i++)
//       {
//             sum += i;
//       }
//       return sum;
// }
// console.log(`Total of 1 to 10 = ${total()}`)

//  chek pelindrome number using named function
// string reverse
// armstrong number

// let a= 100;
// let b = 200;
// function dosum(a,b)
// {
//       // console.log(a+b)
//       return a+b;
// }
// console.log(dosum(10,20))

// -------------------------------------

// function funcOne(arg,arg2,arg3)
// {
//       console.log(`${arg} -  ${arg2} - ${arg3}`)

// }
// funcOne("react", "node js", "vue")
// funcOne("react", "node js")
// funcOne()
// funcOne("null")

// ============= second method of function declaration in js ==============

// let funcTwo = function()
// {
//       console.log(`function  two called....`)
//       return "hello-2";
// }
// funcTwo()

// -----------------------------------------------

// let funcTwo = function()
// {
//       console.log(`function  two called....`)
//       return "hello-2";
// }
// let funcOne = function(xyz)
// {
//       // console.log(xyz)
//       console.log(`function  one called....`)
//       return xyz;
// }
// console.log(funcOne(funcTwo)())

// console.log(funcOne(funcTwo))
// console.log(funcOne(funcTwo()))

// function dosquare(x)
// {
//       return x * x;
// }
// function doCube(y)
// {
//       return y * y * y;
// }
// function doSum(a,b)
// {
//       return a + b;
// }
// console.log(doSum(dosquare(10), doCube(5)))

//------------------------------
// 30-11-2026
//------------------------------

// console.log(() => {}); // function without name called as anonymous function

// function myFunc(arg)
// {
//       // console.log(arg());
//       return arg;
// }
// // myFunc(() => {})
// console.log(myFunc(() => {return "Hello, I am anonymous function"}))

// function func1(arg)
// {
//       return arg;
// }
// function func(arg)
// {
//       return func1(arg);
// }
// console.log(func(()=>{return "hello"})())

//------------------------------
// 02-12-2026
//------------------------------

// arrow function - arrow function is a new feature of ES6. It is a short syntax for writing function expressions. Arrow functions are anonymous and change the way this binds in functions.

// syntax of arrow function

// let functionName = (parameter1, parameter2, parameter3) => {
//     // function body
//     return value;
// }

// let dosquare = (a) => a * a;
// console.log(dosquare(10)); // 100

// let dosum = (a, b) => a + b;
// console.log(dosum(10, 20));

// --------------------------------------

// let func1 = () =>{
//     return () =>{
//         return () => {
//             return "Hello, I am arrow function"
//         }
//     }
// }
// console.log(func1()()())

// ---------------------------------------
//        default paramiter function
// ---------------------------------------

// when u dont pass value at tha time of call it automatically get defult paramiter that you declate at tha time of create

// function func(arg1,arg2 ="rohit")
// {
//     console.log(arg1,arg2)
// }
// func("mohit");

// ---------------------------------------
//        rest paramiter function
// ---------------------------------------

// hold/store more then one value in single argument

// ... called as spread operator
// ** imp - only one sprade opreter can use per function
// ** imp - A rest parameter must be last in a parameter list.

// function func(...arg)
// {
//     console.log(arg)
// }
// func("one",2,3.0)

// ----------------------------------------------------
//    IIFE- Immediately Invoked Function Expression
// ----------------------------------------------------

//ES9

// ((arg1, arg2) => {
//   console.log(arg1, arg2);
// })("hello");

//------------------------------
// 03-12-2026 most important
//------------------------------

// callback function - A callback function is a function that is
//                     passed as an argument to another function
//                     and is executed after some operation has been completed.

// ---------------------------------------------

// ----------------
//  callback hell
// ----------------

// Synchronous Code Example
// -----------------------------
// console.log(" I ");

// console.log(" eat ");

// console.log(" Ice Cream ");

// Asynchronous Code Example
// console.log("I");

// // This will be shown after 2 seconds

// setTimeout(()=>{
//   console.log("eat");
// },2000)

// console.log("Ice Cream")
// -----------

// let stocks = {
//   Fruits: ["strawberry", "grapes", "banana", "apple"],
//   liquid: ["water", "ice"],
//   holder: ["cone", "cup", "stick"],
//   toppings: ["chocolate", "peanuts"],
// };

// let order = (call_production) =>{
//     console.log("Order placed. Please call production")
//     call_production();
// };

// let production = () =>{
//     console.log("Production has started")
// };

// order(production);

// let order = (fruit_name, call_production) => {
//   setTimeout(function () {
//     console.log(`${stocks.Fruits[fruit_name]} was selected`);
//     call_production();
//   }, 2000);
// };
// let production = () => {
//   setTimeout(() => {
//     console.log("production has started");
//     setTimeout(() => {
//       console.log("Fruits chopped...");
//       setTimeout(() => {
//         console.log("Add Water and ICE...");
//         setTimeout(() => {
//           console.log("Start the machine");
//           setTimeout(() => {
//             console.log(`Ice cream placed on ${stocks.holder[1]}`);
//             setTimeout(() => {
//               console.log(`${stocks.toppings[0]} as toppings`);
//               setTimeout(() => {
//                 console.log("Enjoy!.. ICE - Creame");
//               }, 1000);
//             }, 1000);
//           }, 2000);
//         }, 1000);
//       }, 1000);
//     }, 2000);
//   }, 0);
// };
// order(0, production);

// -----------------------------------------------

// --------------------
// 08-12-2026 promise
// --------------------

// tutorial link https://www.freecodecamp.org/news/javascript-async-await-tutorial-learn-callbacks-promises-async-await-by-making-icecream/

// let myPromise =  new Promise((res,rej)=>{

// });
// console.log(myPromise);

// //let prom = new Promise((resolve, reject) => {
//   let num= 10 + 100;
//   if (num === 20) {
//     resolve("This resolve should come in the then block");
//   } else {
//     reject("This reject should come in the catch block");
//   }
// });
// prom
//   .then((msg) => console.log("then block -->", msg))
//   .catch((msg) => console.log("catch block -->", msg));

// ----------------------------------------------------------------------------

// let is_shop_open = false;

// let order = ( time, work ) => {
//   return new Promise( ( resolve, reject )=>{
//     if( is_shop_open ){
//       resolve( )
//     }
//     else{
//       reject( console.log("Our shop is closed") )
//     }
//   })
// }

// let order = (time, work) => {
//   return new Promise((resolve, reject) => {
//     if (is_shop_open) {
//       setTimeout(() => {
//         resolve(work());
//       }, time);
//     } else {
//       reject(console.log("Our shop is closed"));
//     }
//   });
// };
// order(2000, () => console.log(`${stocks.Fruits[0]} was selected`))
// .then(() => {
//   return order(0, () => console.log("production has started"));
// })
// // step 3
// .then(()=>{
//   return order(2000, ()=>console.log("Fruit has been chopped"))
// })
// // step 4
// .then(()=>{
//   return order(1000, ()=>console.log(`${stocks.liquid[0]} and ${stocks.liquid[1]} added`))
// })
// .then(()=>{
//   return order(1000, ()=>console.log("start the machine"))
// })
// // step 7
// .then(()=>{
//   return order(3000, ()=>console.log(`${stocks.toppings[0]} as toppings`))
// })
// // Step 8
// .then(()=>{
//   return order(2000, ()=>console.log("Serve Ice Cream"))
// })
// .catch(()=>{
//   console.log("Customer left")
// })
// .finally(()=>{
//   console.log("end of day")
// })

// let prom = new Promise((resolve, reject) => {
//   let num= 10 + 100;
//   if (num === 20) {
//     resolve("This resolve should come in the then block");
//   } else {
//     reject("This reject should come in the catch block");
//   }
// });

// prom
//   .then((msg) => console.log("then block -->", msg))
//   .catch((msg) => console.log("catch block -->", msg));

// async function test()
// {
//   return "myPromise";
// }
// // console.log(test())
// test().then

// function myTest()
// {
//   return new Promise((resolve)=>{
//     setTimeout(()=>{
//       resolve("mytest func. promise resolve")
//     },1000)
//   })
// }
// async function test()
// {
//   console.log("start...")
//   let newTets = await myTest()
//   console.log(newTets)
// }
// // console.log(test())
// test()

// async function kitchen(){
//    try{

// // time taken to perform this 1 task
//      await time(2000)
//      console.log(`${stocks.Fruits[0]} was selected`)
//    }

//    catch(error){
//      console.log("Customer left", error)
//    }

//    finally{
//       console.log("Day ended, shop closed")
//     }
// }

// // Trigger
// kitchen();

// -----------------------------------------------------------------------

// ---------------------------------
//      map reduce filter
// ---------------------------------

//----------------------------------
// for
// for..of - work on array only and ingnore tha key valiuie pare in tha array like a['a'] = 100
//  for.. in - work on array and object both and it give tha key value pair in tha array and object.
// forEach - work on array only and ingnore tha key valiuie pare in tha array like a['a'] = 100 like for..of but it is a function and it is a method of array object.
// ---------------------------------

//array
// const array = ["a", "b", "c"];
// const array = ["a", 10,200.25, "c"];

// for (let element of array) {
//   console.log(element);
// }

// const iterable = [10, 20, 30];
// let total=0;
// for (let value of iterable) {
//   total += value;
// }
// console.log(total);

// for in
// The JavaScript for-in loops through the enumerable properties of an object

//object
// const object = { a: 1, b: 2, c: 3 };

// for (const property in object) {
//   console.log(`${property}: ${object[property]}`);
// }

// const obj = { a: 1, b: 2, c: 3 };

// for (const prop in obj) {
//   console.log(`obj.${prop} = ${obj[prop]}`);
// }

// const array = { a: 1, b: 2, c: 3 };
// for (let element of array) {
//   console.log(element);
// }

// const obj = [10, 20, 30];
// for (const prop in obj) {
//   console.log(`obj.${prop} = ${obj[prop]}`);
// }

// let obj = [10,20,30]
// obj['a'] = 100;

// for (const prop in obj) {
//   console.log(`obj.${prop} = ${obj[prop]}`);
// }
// for (const prop of obj) {
//   console.log(`${prop}`);
// }

// ---------------------------------

// obj.forEach((obj)=>{
//    console.log(obj)
// })
// obj.forEach((element,index)=>{
//    console.log(`${element} - ${index}`)
// })
// obj.forEach((element,index,obj)=>{
//    console.log(`${element} - ${index} - ${obj}`)
// })

// console.log(arr.length)

// ------------------------------------------

// --------------------
//      Map
// --------------------

// const numbers = [1,2,3,4];
// let dosquare =(num) =>{
//         return num*num;
// }
// console.log(dosquare(5))

// let newarry = numbers.map((num) => dosquare(num))
// console.log(newarry)

//------------

// const array1=["1","2","3","4"]
// console.log(array1)
// let arraystr = array1.map((num)=>{return parseInt(num)})
// console.log(arraystr)

// --------------------
//      filter
// --------------------

// const array = [-3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];

// function isPrime(n) {
//   if (n < 2) {
//     return false;
//   }
//   if (n % 2 === 0) {
//     return n === 2;
//   }
//   for (let factor = 3; factor * factor <= n; factor += 2) {
//     if (n % factor === 0) {
//       return false;
//     }
//   }
//   return true;
// }

// console.log(array.filter(isPrime)); // [2, 3, 5, 7, 11, 13]

// --------------------
//      reduce
// --------------------

// // 0 + 1 + 2 + 3 + 4
// // const sumWithInitial = array.reduce(
// //   // (accumulator, currentValue) => {console.log(`acc - ${accumulator} | curr - ${currentValue}`)}
// //    (accumulator, currentValue) => {accumulator + currentValue},
// //   initialValue,
// //   console.log(`acc - ${accumulator} | curr - ${currentValue}`)
// // );

// const array = [1, 2, 3, 4, 5, 6, 7, 8];
// const initialValue = 0;
// const sumWithInitial = array.reduce((accumulator, currentValue) => {
//   console.log(`acc - ${accumulator} | curr - ${currentValue}`)
//   return accumulator + currentValue;
// }, initialValue);

// console.log(sumWithInitial);
// // Expected output: 10

// object methods =>>  **call , **apply and bind method

// this
// --------

// const human = {
//   name: "mohit",
//   hobby: "reading",
//   work() {
//     console.log(`my name is ${this.name}. im profeserr...`);
//   },
// };
// human.work();

// -------------------------------------

// call
// ---------

// let objname ={
//     name :"krish"
// }

// const human = {
//   name: "mohit",
//   hobby: "reading",
//   work(mywork) {
//     console.log(`my name is ${this.name}. i am a ${mywork}`);
//   },
// };

// human.work.call(objname,"cricket")

// apply
// ------------

// let objname = {
//   name: "krish",
// };

// const human = {
//   name: "mohit",
//   hobby: "reading",
//   work(...mywork) {
//     console.log(`my name is ${this.name}. i am a ${mywork}`);
//   },
// };

// human.work.apply(objname, ["cricket"]);

// ----------------------------------------------------------------

// bind
// ------

// retun a new function when call 


// let objname = {
//   name: "krish",
// };

// const human = {
//   name: "mohit",
//   hobby: "reading",
//   work(...mywork) {
//     console.log(`my name is ${this.name}. i am a ${mywork}`);
//   },
// };

// let test = human.work.bind(objname, "cricket");
// test()
