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



function rockPaperScissors() {
    const options = ["камень", "ножницы", "бумага"];

    const playerChoice = prompt(
        "Выбери камень, ножницы или бумагу"
    );

    if (playerChoice === null) {
        return;
    }

    const choice = playerChoice.trim().toLowerCase();

    if (!options.includes(choice)) {
        alert("Неверный выбор! Введи камень, ножницы или бумагу.");
        return;
    }

    function getComputerChoice() {
        const idx = Math.floor(Math.random() * options.length);
        return options[idx];
    }

    function compare(a, b) {
        if (a === b) {
            return "Ничья!";
        }

        const wins = {
            камень: "ножницы",
            ножницы: "бумага",
            бумага: "камень"
        };

        return wins[a] === b ? "Ты победил!" : "Ты проиграл!";
    }

    const computerChoice = getComputerChoice();
    const result = compare(choice, computerChoice);

    alert(
        "Твой выбор: " + choice +
        "\nВыбор компьютера: " + computerChoice +
        "\n\n" + result
    );
}
