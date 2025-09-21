
 const questions = [
    {
        question: "What language runs in a web browser?",
        options: ["Java", "C", "Python", "JavaScript"],
        answer: "JavaScript"
    },
    {
        question: "Which of the following is NOT a JavaScript data type?",
        options: ["String", "Number", "Boolean", "Float"],
        answer: "Float"
    },
    {
        question: "What does DOM stand for?",
        options: ["Document Object Model", "Data Object Management", "Document Oriented Module", "Desktop Object Mode"],
        answer: "Document Object Model"
    },
    {
        question: "Which command is used to check the installed Node.js version?",
        options: ["node --v", "node -v", "npm -v", "node version"],
        answer: "node -v"
    },
    {
        question: "What does 'npm' stand for?",
        options: ["Node Package Manager", "New Project Manager", "Node Program Module", "Network Package Manager"],
        answer: "Node Package Manager"
    }
]
   
 
const question =  document.getElementById('question')
let  QuestionOptions =  document.getElementById('options')
const next = document.getElementById('next')
const result    = document.getElementById('result')
const  score  = document.getElementById('score')

let currentQuestion = 0
let quizScore  = 0 

function displayQuestions(){
    let displayingQuestion  =  questions[currentQuestion]
    question.innerText = displayingQuestion.question 
    QuestionOptions.innerHTML=''
    displayingQuestion.options.map((ans)=>{
    
        let li = document.createElement('li')
        li.innerText= ans
        li.addEventListener('click',()=>AfterClick(li,ans))
        QuestionOptions.appendChild(li)
      })
    
}



function AfterClick (li,ans){
    let allOptions = QuestionOptions.querySelectorAll('li')
    allOptions.forEach((list)=>  
        list.classList.remove('selected')
)
    li.className= 'selected' 

    if(ans == questions[currentQuestion].answer){
        quizScore++
    }

} 



next.addEventListener('click',()=>{

    const selected =QuestionOptions.querySelector('.selected')
    //  console.log(selected) 
    if(!selected){
        alert('please select an option')
        return
    }
    currentQuestion++

    if(currentQuestion<questions.length){
        displayQuestions()
    }else{
        showResult()
    }
})



const showResult= function(){
    document.getElementById('question-box').classList.add('hide')
    next.classList.add('hide')
    result.classList.remove('hide');
    score.innerText= `${quizScore}/${questions.length}`;
}

displayQuestions()











