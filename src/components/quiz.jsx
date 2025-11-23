import { useState } from "react";
import Results from "./results";

function Quiz(){

    const questionBank = [
      {
        question: "Which one of the dinosaur is carnivour?",
        options: ["Pyroraptor" , "Ankylosaurus", "Stegosaurus"],
        answer : "Pyroraptor"
      },
      {
         question: "Which one of the dinosaur is Herbivour?",
        options: ["Pyroraptor" , "Ankylosaurus", "Velociraptor"],
        answer : "Ankylosaurus"
      },
      {
         question: "Which one of the dinosaur is known as the King of Dinosaurs?",
        options: ["Tyrannosaurus Rex (T-Rex)" , "Spinosaurus", "Gigantosaurus"],
        answer : "Tyrannosaurus Rex (T-Rex)"
      },
        {
         question: "What is the largest dinosaur?",
        options: ["Gigantosaurus" , "Spinosaurus", "Argentinosaurus"],
        answer : "Argentinosaurus"
      },
         {
         question: "Did dinosaurs live on all the continents? ",
        options: ["Yes" , "No", "May be"],
        answer : "Yes"
      },
       {
         question: "Did dinosaurs have feathers?",
        options: ["Yes, All of them" , "Yes, some of them", "Not at all"],
        answer : "Yes, some of them"
      },

      {
         question: "What does the name dinosaur mean? ",
        options: ["Creepy Lizard" , "Scary Lizard", "Terrible Lizard"],
        answer : "Terrible Lizard"
      },
      {
         question: "Who studies dinosaurs? ",
        options: ["Zooarchaeology" , "Paleontologist", "Paleoanthropology"],
        answer : "Paleontologist"
      },
      {
         question: " What was the first dinosaur to be discovered? ",
        options: ["Megalosaurus" , "Brachiosaurus", "Brontosaurus"],
        answer : "Megalosaurus"
      },
      {
         question: " Which period dinosaurs were the fastest?",
        options: ["Triassic." , "Jurassic", "Cretaceous"],
        answer : "Cretaceous"
      }
     
     

     

    ];


    const initialAnswers = [null, null, null,null,null,null,null,null,null,null];
    const [newUserAnswer , setUserAnswers] = useState(initialAnswers);
    const [currentQuestion , setCurrentQuestion] = useState(0);
    const [isQuizFinished , setIsQuizFinished] = useState(false);

    const selectedoption = newUserAnswer[currentQuestion];

    function handleSelectedOption(option){
        const newAnswerArray = [...newUserAnswer]
        newAnswerArray[currentQuestion] = option
       setUserAnswers(newAnswerArray);
    }

    function goToNext(){
        if(currentQuestion == questionBank.length -1){
            setIsQuizFinished(true);
        }
        else{
            setCurrentQuestion(currentQuestion + 1);
        }
        
    }
    function goToPrev(){
        if(currentQuestion > 0){
             setCurrentQuestion(currentQuestion - 1);
        }
   
    }
    function restartQuiz(){
        setUserAnswers(initialAnswers);
        setCurrentQuestion(0);
        setIsQuizFinished(false);
    }

    if(isQuizFinished){
        return(
            <Results newUserAnswer={newUserAnswer} questionBank={questionBank} restartQuiz={restartQuiz}/>
        )
    }

    return( 
        <div> 
            <h2>Question {currentQuestion + 1}</h2>
             <p>{questionBank[currentQuestion].question}</p>
             {questionBank[currentQuestion].options.map((option)=>(
                    <button className={"options" + (selectedoption === option ? " selected" : "")} onClick={ () => handleSelectedOption(option)}>{option}</button>
                ))}

                <div className="navbar-buttons mt-1">
                    <button onClick={goToPrev} disabled={currentQuestion === 0}>Previous</button>
                    <button onClick={goToNext} disabled={!selectedoption}>
                         {currentQuestion === questionBank.length -1 ? "Finish Quiz"  : "Next"}
                         </button>

                </div>
        </div>
    )
}

export default Quiz;