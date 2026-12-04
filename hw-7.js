// task 1

let js = "js";
let toUpperJs = js.toUpperCase();
console.log(toUpperJs);

// task 2

function filterStrings(arr, str) {
    const p = str.toLowerCase();
    return arr.filter(item => item.toLowerCase().startsWith(p))
}

const words = ['Apple', 'apricot', 'Banana', 'AVOCADO', 'cherry'];
console.log(filterStrings(words, 'ap'));
console.log(filterStrings(words, 'A'));


// task 3

console.log(Math.floor(32.58884));
console.log(Math.ceil(32.58884));
console.log(Math.round(32.58884));


// task 4

let numbers = [52, 53, 49, 77, 21, 32]
console.log(Math.min(...numbers));
console.log(Math.max(...numbers));


// task 5

function randomNumber(nums) {
    let randomIndex = Math.floor(Math.random() * nums.length);
    console.log(nums[randomIndex]);
}

randomNumber([52, 53, 49, 77, 21, 32]);


// task 6

function randomNumbers(num) {
    let arr = [];
    let lengthArr = Math.floor(num / 2);

    for (let i = 0; i < lengthArr; i++) {
        arr.push(Math.floor(Math.random() * (num + 1)));
    }

    return arr;
}

console.log(randomNumbers(5));


// task 7

function randomMinMaxNumbers(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min
}

console.log(randomMinMaxNumbers(5, 15));

// task 8

console.log(new Date().getDate());


// task 9

let currentDate = new Date();
let futureDate = new Date(currentDate);

futureDate.setDate(futureDate.getDate() + 73)
console.log(futureDate);


// task 10

function formatDate(date) {
    const days = [
        "Воскресенье", "Понедельник", "Вторник", "Среда", "Четверг",
        "Пятница", "Суббота"
    ];

    const months = [
        "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
        "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"
    ];

    let day = date.getDate();
    let month = months[date.getMonth()];
    let year = date.getFullYear();
    let weekDay = days[date.getDay()];

    let hours = String(date.getHours()).padStart(2, "0");
    let minutes = String(date.getMinutes()).padStart(2, "0");
    let seconds = String(date.getSeconds()).padStart(2, "0")

    return `Дата: ${day} ${month} ${year} - это ${weekDay}. Время: ${hours}:${minutes}:${seconds}`;
}

console.log(formatDate(new Date()));