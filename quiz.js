function startQuiz() {
    const quiz = [
        {
            question: "Какой цвет небо?",
            options: ["1. Красный", "2. Синий", "3. Зеленый"],
            correctAnswer: 2
        },
        {
            question: "Сколько дней в неделе?",
            options: ["1. Шесть", "2. Семь", "3. Восемь"],
            correctAnswer: 2
        },
        {
            question: "Сколько у человека пальцев на одной руке?",
            options: ["1. Четыре", "2. Пять", "3. Шесть"],
            correctAnswer: 2
        }
    ];

    let correctCount = 0;

    for (let i = 0; i < quiz.length; i++) {
        const answer = prompt(quiz[i].question + "\n\n" + quiz[i].options.join("\n"));

        if (answer === null) {
            return;
        }

        if (Number(answer) === quiz[i].correctAnswer) {
            correctCount++;
        }
    }

    alert("Правильных ответов: " + correctCount + " из " + quiz.length);
}


function guessNumbers() {
    let randomNumber = Math.floor(Math.random() * 100) + 1;
    let userNumber = Number(prompt('Угадай число от 1 до 100'));

    while (userNumber !== randomNumber) {
        if (userNumber > randomNumber) {
            alert("Меньше!")
        } else if (userNumber < randomNumber) {
            alert("Больше!")
        } 

        userNumber = Number(prompt("Попробуй еще раз!"))
    }
    alert("Ты угадал!")
}


function simpleArithmetic() {
    let num1 = Math.floor(Math.random() * 10) + 1;
    let num2 = Math.floor(Math.random() * 10) + 1;

    let operations = ["+", "-", "*", "/"]
    let randomIndex = Math.floor(Math.random() * operations.length);
    let operation = operations[randomIndex];
    let answer = Number(prompt(`${num1} ${operation} ${num2} = ?`))
    let correctAnswer;

    if (operation === "+") {
        correctAnswer = num1 + num2;
    }

    if (operation === "-") {
        correctAnswer = num1 - num2;
    }

    if (operation === "*") {
        correctAnswer = num1 * num2;
    }

    if (operation === "/") {
        correctAnswer = num1 / num2;
    }

    if (answer === correctAnswer) {
        alert("Правильно!")
    } else {
        alert("Неправильно!")
    }
}


function reverseText() {
    let textUser = String(prompt("Введи текст"))
    let reversingText = textUser.split("").reverse().join("");
    alert(reversingText)
}