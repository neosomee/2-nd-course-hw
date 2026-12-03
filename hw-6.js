// task 1

const arr = [1, 5, 4, 10, 0, 3]

for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);

    if (arr[i] === 10) {
        break
    }
}


// task 2

console.log(arr.indexOf(4));

// task 3

const arr1 = [1, 3, 5, 10, 20]
console.log(arr1.join(" "));

// task 4

const arr2 = [];

for (let i = 0; i < 3; i++) {
    arr2[i] = [];

    for (let j = 0; j < 3; j++) {
        arr2[i][j] = 1;
    }
}

console.log(arr2);

// task 5

const arr3 = [1, 1, 1];

console.log(arr3.push(2, 2, 2));

// task 6

const arr4 = [9, 8, 7, 'a', 6, 5];

arr4.sort()
arr4.pop('a')

console.log(arr4);

// task 7

const arr5 = [9, 8, 7, 6, 5];

let askUser = prompt('Угадай число');

if (arr5.includes(Number(askUser))) {
    alert("Угадал");
} else {
    alert("Не угадал");
}

// task 8

let str = "abcdef"
str.reverse()
console.log(str);

// task 9

const arr6 = [[1, 2, 3], [4, 5, 6]];

const result = [...arr6[0], ...arr6[1]];

console.log(result); 


// task 10

const arr7 = [1, 2, 5, 7, 10];

for (let i = 0; i < arr.length - 1; i++) {
    console.log(arr[i] + arr[i + 1]);
}

// task 11

function squareArray(arr8) {
  return arr8.map((num1) => num1 * num1);
}

console.log(squareArray([1, 2, 3, 4, 5])); 

// task 12

function wordLengths(arr9) {
  return arr9.map((word) => word.length);
}

console.log(wordLengths(['яблоко', 'кот']));


// task 13

function getNegatives(arr9) {
  return arr9.filter((num) => num < 0);
}

console.log(getNegatives([5, -3, 0, -8, 12, -1])); 


// task 14

const numbers = [];

for (let i = 0; i < 10; i++) {
  numbers.push(Math.floor(Math.random() * 11));
}

const evens = numbers.filter((num2) => num2 % 2 === 0);

console.log('Исходный массив:', numbers);
console.log('Чётные значения:', evens);


// task 15

const numbers2 = [];

for (let i = 0; i < 6; i++) {
  numbers.push(Math.floor(Math.random() * 10) + 1); 
}

let sum = 0;
for (let i = 0; i < numbers.length; i++) {
  sum += numbers[i];
}

const average = sum / numbers.length;

console.log(numbers);
console.log(average);