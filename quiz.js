// quiz questions (multiple choice)
const quizQuestions = [
    {
        question: "Which team won the IPL title in 2024?",
        options: ["Kolkata Knight Riders", "Sunrisers Hyderabad", "Chennai Super Kings", "Mumbai Indians"],
        answer: "a",
        hint: "Shreyas Iyer was the captain"
    },
    {
        question: "How many runs did Virat Kohli score in IPL 2016?",
        options: ["970", "971", "972", "973"],
        answer: "d",
        hint: "Highest-ever season total in IPL history"
    },
    {
        question: "What is the largest ocean on Earth?",
        options: ["Atlantic", "Arctic", "Pacific", "Indian"],
        answer: "c",
        hint: "Covers a lot of area between Asia & America"
    },
    {
        question: "Who holds the record for the fastest century in ODI cricket?",
        options: ["AB de Villiers", "Virat Kohli", "Rohit Sharma", "Chris Gayle"],
        answer: "a",
        hint: "Known as Mr. 360"
    },
    {
        question: "Which gas do plants absorb?",
        options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
        answer: "c",
        hint: "Released heavily due to pollution"
    }
];


// main quiz function
function runQuiz() {

    let score = 0;
    alert("Quiz starting... You have 10 seconds per question!");

    for (let i = 0; i < quizQuestions.length; i++) {

        let q = quizQuestions[i];

        // making the options text
        let opts =
            `a) ${q.options[0]}
b) ${q.options[1]}
c) ${q.options[2]}
d) ${q.options[3]}`;

        // timer logic
        let timeUp = false;
        let timer = setTimeout(() => {
            timeUp = true;
        }, 10000);

        let ans = prompt(`Q${i + 1}. ${q.question}\n\n${opts}\n\n(You have 10 seconds)`);

        clearTimeout(timer);

        if (timeUp) {
            alert("Time's up! \nHint: " + q.hint);
            continue;
        }

        if (ans === null) {
            alert("You skipped this question.");
            continue;
        }

        ans = ans.trim().toLowerCase();

        if (ans === q.answer) {
            score++;
            alert("Correct!");
        } else {
            let correctOptionIndex = q.answer.charCodeAt(0) - 97;
            alert("Wrong!\nCorrect answer: " + q.answer + ") " + q.options[correctOptionIndex] + "\nHint: " + q.hint);
        }
    }

    alert(`Quiz finished!\nYour Score: ${score}/${quizQuestions.length}`);

    // HIGH SCORE SYSTEM
    let oldHigh = localStorage.getItem("highScore") || 0;

    if (score > oldHigh) {
        localStorage.setItem("highScore", score);
        alert("New High Score! 🎉");
    } else {
        alert("Your highest score so far: " + oldHigh);
    }

    // score-based comments
    if (score === quizQuestions.length) {
        alert("Amazing! Perfect score!");
    } else if (score >= quizQuestions.length * 0.7) {
        alert("Great job! You're doing well.");
    } else {
        alert("Keep practicing! You'll improve.");
    }

    // restart option
    if (confirm("Do you want to play again?")) {
        runQuiz();
    }
}

// to start the quiz:
// runQuiz();
