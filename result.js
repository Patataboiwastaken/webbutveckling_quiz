let questions = [['Vad är lika med 1+1?', '1', '2', '3', '0'], ['Vad är lika med 4*4?', '12', '14', '16', '18'], ['3 Vad är lika med 2^8?', '256', '218', '272', '242'], ['Vad är derivatan av x^2?', 'x', 'x/2', '(x^3)/2', '2x'], ['Vad är formeln för pythagoras sats?', 'a^2 = b^2-c^2', 'a = b2+c2', 'a^2 = b^2+c^2', 'a = kx+m'], ['Vilket av följande tal har 0 rest?', '75/4', '172/5', '69/3', '17/2'], ['Anta att formerna har samma volym, vilken form har minst yta?', 'kub', 'pyramid', 'kon', 'sfär'], ['Vilken approximering av pi är mest korrekt?', '3.141592', '3.141593', '3.141693', '3.141692'], ['Vilket tal kan skrivas utan decimal eller bråkstreck?', '228125 / 625', '365 / 15', '123841234 / 25', '212344 / 3'], ['Vad är derivatan av 1?', 'x', '1/0', 'y', '0']]
let right_answers = [1,2,0,3,2,2,3,1,0,3]

function create_elements(){
    //iterates over the list of questions
    for(i=0; i<questions.length; i++){
        //create h1 with the question
        const question = document.createElement("h1")
        question.id = "question"
        question.className = "centered"
        if(answer_list[i] == right_answers[i])
            question.innerHTML = questions[i][0] + "✅"
        else
            question.innerHTML = questions[i][0] + "❌"
        document.body.insertBefore(question,document.body.childNodes[-1])

        //create container for answers
        var container = document.createElement("div")
        container.className = "answer_container"
        document.body.insertBefore(container,document.body.childNodes[-1])
        container = document.querySelector(".answer_container:last-of-type")
        
        //create and add every answer into the container
        for(y=1; ii<questions[i].length; y++){
            const alternative = document.createElement("div")
            alternative.className = "answer_box"
            alternative.innerHTML = questions[i][y]
            //set background of selected answer to red
            if(answer_list[i] == y-1) alternative.style.backgroundColor = "red"
            //set background of correct answer to green (overrides the red if correct answer is selected)
            if(right_answers[i] == y-1) alternative.style.backgroundColor = "green"

            container.insertBefore(alternative,document.body.childNodes[-1])
        }

        
    }
}

//converts selected answers stored in window.name into list
answer_list = window.name.split("/")
//converts selected answers to numbers
for(i=0; i<answer_list.length; i++) answer_list[i] = Number(answer_list[i])

//checks how many answers were answered correctly
questions_answered_right = 0
for(i=0; i<answer_list.length; i++){
    if(answer_list[i] == right_answers[i]) questions_answered_right++
}

//displays message based on fraction of correct answers
if(questions_answered_right/questions.length > 4/5) document.querySelector("#message").innerHTML = "Väldigt Bra Jobbat (^O^)"
else if(questions_answered_right/questions.length > 1/2) document.querySelector("#message").innerHTML = "Bra jobbat ('v')"
else if(questions_answered_right/questions.length > 1/3) document.querySelector("#message").innerHTML = "Okej ('-')"
else document.querySelector("#message").innerHTML = "Inte Okej (;-;)"


//makes question_counter display correct/total questions
element = document.querySelector("#question_counter")
element.innerHTML = questions_answered_right+"/"+answer_list.length

//set background of bar to red to indicate portion of wrong answers
element = document.querySelector("#progress_bar_box")
element.style.backgroundColor = "red"

//sets length of green portion of the bar to the fraction of correct answers
element = document.querySelector("#progress_bar_green")
element.style.width = (60*(questions_answered_right)/answer_list.length)+"vw"


create_elements()

