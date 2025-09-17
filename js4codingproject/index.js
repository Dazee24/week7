console.log("codeAlong");

//* ANCHOR 1a.
//Create an array called ages that contains the following values:
//3, 9, 23, 64, 2, 8, 28, 93.

let ages = [3, 9, 23, 64, 2, 8, 28, 93];
console.log("Ages", ages);
let minusAge = ages[ages.length - 1] - ages[0];
console.log("minusAge", minusAge);

//* ANCHOR 1b.
//here I added a new age to my array and repeated the step above to ensure it is dynamic

ages.push(100);
console.log("Ages after pushing a new value", ages);
let minusAgePush = ages[ages.length - 1] - ages[0];
console.log("minusAge", minusAgePush);

//* ANCHOR 1c.
// I used a loop to iterate through the array and calculate the average age

let sumOfAges = 0;

for (let i = 0; i <ages.length; i++) {
    sumOfAges += ages[i];
    console.log("index:", i, "sumOfAges:", sumOfAges);
}
console.log("Total Sum", sumOfAges);
let average = sumOfAges / ages.length;
console.log("Average", average);

//* ANCHOR 2a.
// I've created another array called names that contain the values shown below
// I used a loop to iterate throught the array and calculate the average number of letters per name. 

let names = ["Sam", "Tommy", "Tim", "Sally", "Buck", "Bob"];
let totalChars = 0;

for(let i = 0; i <names.length; i++) {
  totalChars += names[i].length;
  console.log("index:", i, "name:", names[i], "toalChars:",
  totalChars);
}
let averageName = totalChars / names.length;
console.log("Average of Names;", averageName);

//* ANCHOR 2b.
// Here I used a loop to iterate through the array again and concatenate all the names together 

let concatNames = "";
for (let i = 0; i <names.length; i++) {
  concatNames = concatNames.concat(names[i] + " ");
  console.log(i, "Names concatenated", concatNames);
}

//* ANCHOR 3
console.log("Last element of ages array:", ages[ages.length - 1]);

//* ANCHOR 4
console.log("First element of ages array:", ages[0]);

//* ANCHOR 5
// Below is a new array and loop to iterate over the previously created names array 

let nameLengths = [];
for(let i = 0; i <names.length; i++) {
  nameLengths.push(names[i].length);
  console.log("Name lengths array:", nameLengths);
}
//* ANCHOR 6
// This loop is to iterate over the nameLengths array I also calculated the sum of all the elements in the array 

let charsTotal = 0;
for(let i = 0; i <nameLengths.length; i++) {
  charsTotal += nameLengths[i];
  console.log("CharsTotal:", charsTotal);
}
//* ANCHOR 7
// This function takes two parameters, word and n, are arguments and returns the word concatenated to itself n number of times

function concatWords(word, n) {
  console.log("Word Par:", word, "n Par:", n);
  let concat = word.repeat(n);
  console.log(concat);
}
concatWords("Hello", 3);

//* ANCHOR 8
// This function was created to take two parameters, firstName and lastName, and returns full name

function fullName(firstName, lastName) {
  let fullName = firstName + " " + lastName;
  console.log(fullName);
}
fullName("Matthew", "Cox");

//* ANCHOR 9
// Here is a function that takes an array of numbers and return true if the sum of all the numbers in the array is greater than 100.

let numbers1 = [100, 200, 300, 400];
let numbers2 = [1, 2, 3, 4];

function sumNumbersArray(array) {
  let total = 0;

  for(let i = 0; i <array.length; i++) {
    total += array[i];
    console.log("Total:", total);
  }

  if (total > 100) {
    console.log("Total:", total, true);
    return true;
  } else {
    console.log("Total:", total, false);
    return false;
  }
}
sumNumbersArray(numbers2);

//* ANCHOR 10
// This function takes an array of numbers and returns the average of all the elements in the array

function calculateNumbersAverage(array) {
  let total = 0;

  for(let i = 0; i <array.length; i++) {

    total += array[i];
    console.log("calculate Function, total;", total);
  }

  let average = total / array.length;
  console.log("Average of numbers:", average);
  return average;
}
calculateNumbersAverage(numbers1);

//* ANCHOR 11
// Function takes two array of numbers and return true if
// the average of the elements in the first array is greater than the average of the elements in the second array.
let numbers3 = [100, 100, 100];
let numbers4 = [100, 100, 100];

function twoAverages(array1, array2) {
  console.log("Parameters:", array1, array2);
  let total1 = 0;
  let total2 = 0;
  for(const number of array1) {
    total1 += number;
    console.log("Current number loop1:", number, "Total1:",
    total1);
}

for(const number of array2) {
  total2 += number;
  console.log("Current number loop2:", number, "total2:",
  total2);
}
let average1 = total1 / array1.length;
let average2 = total2 / array2.length;

console.log("Averages", average1, average2);

if (average1 > average2) {
 console.log(true);
 return true;
} else if (average1 < average2) {
  console.log(false);
  return false;
} else {
  console.log("Numbers are equal");
}
}
twoAverages(numbers3, numbers4);

//* ANCHOR 12
// This function called willBuyDrink takes a boolean 
// isHotOutside and a number moneyInPocket will return true if it is hot outside
// and if moneyInPocket is greater than 10.50

function willBuyDrink(isHotOutside, moneyInPocket) {
  console.log("Parameters", isHotOutside, moneyInPocket);
  let buyDrink = isHotOutside === true && moneyInPocket > 10.5;
  console.log("Buy a drink?", buyDrink);
  return buyDrink;
}

willBuyDrink(true, 5);