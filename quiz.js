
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
