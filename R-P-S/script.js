 //What the evil function does on js code.

function evil(a,b){
  arguments[0] = 43;
  return;
}
const evilNum = evil(1,2);
console.log(evilNum);


//Rock Paper Scisser project

 
//if statement:
let Name = "Bharath";
let hours = 2;
if (hours <= 12) {

  console.log(`Good Morning ${Name}`);
}
else if (hours >= 12 && hours <= 16){
  console.log(`Good AfterNoon ${Name} `);
}
else if (hours > 16 && hours < 20)
{
  console.log(`Good Evening ${Name}`);
}
else{
  console.log(`Good Night ${Name}`);
}

//2.
let age = 2;
const isHoliday = false;
if (isHoliday === true) {
  if ( age <= 6 || age >= 65) {
  const isHoliday = false;
  console.log(isHoliday,"Discount");
  }
  else{
    isHoliday;
    console.log(isHoliday, "No Discount");
  } 
}
else {
  console.log("You are not on time");
}


//Script 7:-

function convertToFahrenheit(celsius) {
  
  let fahrenheit = (celsius * 9 / 5) + 32;
  return fahrenheit;
}

console.log(convertToFahrenheit(25));

function convertToCelsius(fahrenheit){
  let celsius = (fahrenheit - 32) * 5 / 9;
  return celsius;
}
console.log(convertToCelsius(86));

function convertToTemperature(degrees, unit) {
  let res = "";
  if (unit === "C") {
    res = (degrees * 9 / 5) + 32;
  }
  else if (unit === "F") {
    res = (degrees - 32) * 5 / 9;
  }
  return res;
}
console.log(convertToTemperature(86,"F"));

function convertLength (length, from, to) {
  const conversionRaito = 1.6;
  let res;
  if (from === "km" && to === "miles") {
    res = length / conversionRaito, "miles";
  }
  else if (from === "miles" && to === "km" ) {
    res = length * conversionRaito, "km";
    return;
  }
  else if (from === "miles" && to === "ft") {
    res = `${length * 5280} "ft"`;
  }
  else if (from === "ft" && to === "miles") {
    res = length * 5280, "miles";
  }
  else if (from === "km" && to === "ft") {
    res = length * 3281, "ft";
  }
  else if (from === "ft" && to === "km") {
    res = length * 3281, "km";
  }
  else if (from === to) {
    res = length;
  }
  else{
    console.log("Invalid value. Please enter 'miles' or 'km'.");
  }
 
}
console.log(convertLength(5, "miles", "km"));

// script:8;

let obj11 = {
  name: "pinMec",
  price: 500,
}
let obj12 = {
  name: "pinMec1",
  price: 200,
}

function comparePrice(product1, product2){
  
  if (product1.price < product2.price) {
    console.log(product1);
  }
  else if (product1.price > product2.price) {
    console.log(product2);
  }
  else{
    console.log("error");
  }

  if (product2.price >     product1.price) {
    console.log(product2);
  }
  else if (product2.price < product1.price) {
    return product1;
  }
  else{
    console.log("error");
  }
  return product1,product2;
}

console.log(comparePrice(obj11, obj12));

//script 9:-

obj11.name = "Pen Mec";
obj11.price = 200;
obj12.name = "Pen Mec";
obj12.price = 200;

let obj123 = obj11;

function isSameProduct (product1, product2) {
  if (product1 == product2) {
    return true;
  }
  else if (product1 != product2) {
    return false;
  }
  else{
    console.log("Error");
  }
} 
console.log(isSameProduct(obj11, obj123));



//script 9:-

let message = "Good Morning";
//toUpperCase Method
console.log(message.toLowerCase());

//toLowerCase Method
console.log(message.toLowerCase());
//repect method
console.log(message.repeat(2));


//Script 10:-
let store = localStorage.getItem('calculate'); 

console.log(store);
const upd = updateCal();
function updateCal(calculate) {
  if (calculate == "1") {
    console.log(1);
  }
  else if (calculate === "2") {
    console.log(2);
  }
  else if (calculate === "3") {
    console.log(3);
  }
  else if (calculate === "4") {
    console.log(4);
  }
  else if (calculate === "5") {
    console.log(5);
  }
  else if (calculate === "6") {
    console.log(6);
  }
  else if (calculate === "7") {
    console.log(7);
  }
  else if (calculate === "8") {
    console.log(8);
  }
  else if (calculate === "9") {
    console.log(9);
  }else if (calculate === "0") {
    console.log(0);
  }else if (calculate === "+") {
    console.log("+")
  }
  else if (calculate === "-") {
    console.log("-");
  }
  else if (calculate === "*") {
    console.log("*");
  }
  else if (calculate === "/") {
    console.log("/");
  }
  else if (calculate === "%") {
    console.log("%");
  }
  else if (calculate === "=") {
    eval(calculate);
  }
  localStorage.setItem('calculate',JSON.stringify(calculate));
}
updateCal()

//                ASC:-




function calculateTotal(){
  const js_cost = document.querySelector(".js-cost-input");
  let cost = Number(js_cost.value);

  if (cost > 0 && cost < 40 ) {
    cost += 10;

  }
  else if (cost < 0) {
    cost = "ERROR: cost cost cannot be less then $0";
    document.querySelector(".js-total-cost").classList.add("error");
    document.querySelector(".js-total-cost").innerHTML = `$${cost}`;
  }
  document.querySelector(".js-total-cost").innerHTML = `$${cost}`;

}

function handleCostKeydown(event){
  if (event.key === "Enter") {
    calculateTotal();
  }
  else{
    console.log("num");
  }

}

// demo:-..........................................
let i1 = 10; 
while(i1 > 0) {
  i1--;
  console.log(i1);
}


let arra = [11,32,23];
let w = 0;
while(w < arra.length ) {
  w++;
  if (w< arra.length -1) {
    let loop = arra.map(num => num += 1);
    console.log(loop);
  }
}


const nums = [10, 20, 30];
nums.splice(2, 1, 99);
console.log(nums);
nums.pop(2);
nums[2] = 99;


function getValue(array) {
  let lastindex = array.length - 1;
  return array[lastindex];
  
}
console.log(getValue([11,22,44,55]));
console.log(getValue(['bharath', 'nikhil', 'kummar', 'radha', 'anandan']));

function arraySwap(array) {
  const lastIndex = array.length - 1;

  // We need to save the values first before
  // swapping. Otherwise, if we swap directly,
  // we would lose one of the values.
  const lastValue = array[lastIndex];
  const firstValue = array[0];

  array[0] = lastValue;
  array[lastIndex] = firstValue;

  return array;
}
console.log(arraySwap([1, 20, 22, 24, 5]));
console.log(arraySwap(['hi', 'hello', 'hey']));

function swapp(array1) {


  const lastIndex = array1.length - 1;

  const array0 =  array1[0];

  const arrayLastIndex = array1[lastIndex];

  array1[0] = arrayLastIndex;
  array1[lastIndex] =  array0;

  return array1;
}
console.log(swapp([1,2,3,4,4]));

