let questions = [['Vad är lika med 1+1?', '1', '2', '3', '0'], ['Vad är lika med 4*4?', '12', '14', '16', '18'], ['3 Vad är lika med 2^8?', '256', '218', '272', '242'], ['Vad är derivatan av x^2?', 'x', 'x/2', '(x^3)/2', '2x'], ['Vad är formeln för pythagoras sats?', 'a^2 = b^2-c^2', 'a = b2+c2', 'a^2 = b^2+c^2', 'a = kx+m'], ['Vilket av följande tal har 0 rest?', '75/4', '172/5', '69/3', '17/2'], ['Anta att formerna har samma volym, vilken form har minst yta?', 'kub', 'pyramid', 'kon', 'sfär'], ['Vilken approximering av pi är mest korrekt?', '3.141592', '3.141593', '3.141693', '3.141692'], ['Vilket tal kan skrivas utan decimal eller bråkstreck?', '228125 / 625', '365 / 15', '123841234 / 25', '212344 / 3'], ['Vad är derivatan av 1?', 'x', '1/0', 'y', '0']]
let current_question = 0
let chosen_answer = null
let answer_list = []

function continue_button(){
    //if an answer is selected:
    if ( !(chosen_answer == null)) {
        //save answer
        answer_list.push(chosen_answer)
        //if no more questions: go to result.html
        if(current_question == (questions.length-1)) {
            window.name = answer_list.join("/")
            window.location.href = "result.html"}
        //unselect answer + go to next question
        chosen_answer = null
        current_question++
        update()
    }
    
}

function update(){
    //update progress bar length
    bar = document.querySelector("#progress_bar_green")
    bar.style.width = (60*(current_question+1)/questions.length)+"vw"

    //update question counter text
    temp = document.querySelector("#question_counter")
    temp.innerHTML = (current_question+1) + "/" + questions.length

    //update question and answers text
    temp = document.querySelector("#question")
    temp.innerHTML = questions[current_question][0]
    temp = document.querySelector("#answer1")
    temp.innerHTML = questions[current_question][1]
    temp = document.querySelector("#answer2")
    temp.innerHTML = questions[current_question][2]
    temp = document.querySelector("#answer3")
    temp.innerHTML = questions[current_question][3]
    temp = document.querySelector("#answer4")
    temp.innerHTML = questions[current_question][4]

    //set answer backgrounds to grey
    answer_boxes = document.querySelectorAll(".answer_box")
    for(box of answer_boxes) 
        box.style.backgroundColor = "grey"
}

function change_answer(answer_number){
    //set all answers background to grey
    answer_boxes = document.querySelectorAll(".answer_box")
    for(i=0; i<answer_boxes.length; i++) 
        answer_boxes[i].style.backgroundColor = "grey"
    //set selected answer background to blue
    answer_boxes[answer_number].style.backgroundColor = "blue"
    //save chosen answer
    chosen_answer = answer_number
}

update()



