let questions = [['Vad är lika med 1+1?', '1', '2', '3', '0'], ['Vad är lika med 4*4?', '12', '14', '16', '18'], ['3 Vad är lika med 2^8?', '256', '218', '272', '242'], ['Vad är derivatan av x^2?', 'x', 'x/2', '(x^3)/2', '2x'], ['Vad är formeln för pythagoras sats?', 'a^2 = b^2-c^2', 'a = b2+c2', 'a^2 = b^2+c^2', 'a = kx+m'], ['Vilket av följande tal har 0 rest?', '75/4', '172/5', '69/3', '17/2'], ['Anta att formerna har samma volym, vilken form har minst yta?', 'kub', 'pyramid', 'kon', 'sfär'], ['Vilken approximering av pi är mest korrekt?', '3.141592', '3.141593', '3.141693', '3.141692'], ['Vilket tal kan skrivas utan decimal eller bråkstreck?', '228125 / 625', '365 / 15', '123841234 / 25', '212344 / 3'], ['Vad är derivatan av 1?', 'x', '1/0', 'y', '0']]
let right_answers = [1,2,0,3,2,2,3,1,0,3]

function create_elements(){
    for(i=0; i<questions.length; i++){
        const question = document.createElement("h1")
        question.id = "question"
        question.className = "centered"
        if(answer_list[i] == right_answers[i])
            question.innerHTML = questions[i][0] + "✅"
        else
            question.innerHTML = questions[i][0] + "❌"
        document.body.insertBefore(question,document.body.childNodes[-1])

        var container = document.createElement("div")
        container.className = "answer_container"
        document.body.insertBefore(container,document.body.childNodes[-1])
        container = document.querySelector(".answer_container:last-of-type")
        
        for(ii=1; ii<questions[i].length; ii++){
            const alternative = document.createElement("div")
            alternative.className = "answer_box"
            alternative.innerHTML = questions[i][ii]
            if(answer_list[i] == ii-1) alternative.style.backgroundColor = "red"
            if(right_answers[i] == ii-1) alternative.style.backgroundColor = "green"
            container.insertBefore(alternative,document.body.childNodes[-1])
        }

        
    }
}

answer_list = window.name.split("/")
for(i=0; i<answer_list.length; i++) answer_list[i] = Number(answer_list[i])

questions_answered_right = 0
for(i=0; i<answer_list.length; i++){
    if(answer_list[i] == right_answers[i]) questions_answered_right++
}

if(questions_answered_right/questions.length > 4/5) document.querySelector("#message").innerHTML = "Väldigt Bra Jobbat (^O^)"
else if(questions_answered_right/questions.length > 1/2) document.querySelector("#message").innerHTML = "Bra jobbat ('v')"
else if(questions_answered_right/questions.length > 1/3) document.querySelector("#message").innerHTML = "Okej ('-')"
else document.querySelector("#message").innerHTML = "Inte Okej (;-;)"



element = document.querySelector("#question_counter")
element.innerHTML = questions_answered_right+"/"+answer_list.length

element = document.querySelector("#progress_bar_box")
element.style.backgroundColor = "red"

element = document.querySelector("#progress_bar_green")
element.style.width = (60*(questions_answered_right)/answer_list.length)+"vw"


create_elements()

