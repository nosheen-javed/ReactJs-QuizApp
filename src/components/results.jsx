function Results({questionBank , newUserAnswer, restartQuiz}){


    function getScore(){
        let finalScrore = 0;
        newUserAnswer.forEach((answer , index) => {
            if(answer == questionBank[index].answer){
                finalScrore++;
            }
        });

        return finalScrore;
    }
    const score = getScore();

    return (
        <div>
            <h2>Quiz Completed</h2>
            <h2>{score > 5 ? "Well Done" : ""}</h2>
            <p>Your score: {score}/{questionBank.length}</p>
            <button className="text-white w-100" onClick={restartQuiz}>Restart Quiz</button>
        </div>
    );
}

export default Results;